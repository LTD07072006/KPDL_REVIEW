"""P00: read only data literals, never execute the website."""
import ast
import hashlib
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INDEX = ROOT / "index.html"
OUT = ROOT / "audits/v15/base"


def extract(path=INDEX):
    text = path.read_text(encoding="utf-8")

    def literal(marker, end):
        if text.count(marker) != 1:
            raise ValueError(f"Missing or repeated declaration: {marker}")
        pos = text.index(marker) + len(marker)
        value, stop = json.JSONDecoder().raw_decode(text, pos)
        if not text.startswith(end, stop):
            raise ValueError(f"Unexpected expression after {marker}")
        return value

    grouped = literal("const [Q,T,S,files]=", ", $=")
    data = dict(zip(("Q", "T", "S", "files"), grouped, strict=True))
    data["manualData"] = literal("const manualData=", "\nconst manualTopics=")
    # Only this literal uses single quotes. No calls or variable references allowed.
    start = text.index("const manualTopics=") + len("const manualTopics=")
    data["manualTopics"] = ast.literal_eval(text[start:text.index("\nlet mg=", start)])
    data["thBook"] = literal("const thBook=", ",thFigs=")
    data["thFigs"] = literal(",thFigs=", "\nconst thGiven=")
    return data


def kind(q):
    if not q["o"]:
        return "numeric"
    return "single" if len(q["a"]) == 1 else "multi"


def encode(data):
    return (json.dumps(data, ensure_ascii=False, allow_nan=False, indent=2) + "\n").encode("utf-8")


def products():
    data = extract()
    questions = data["Q"]
    advanced = [q["id"] for q in questions if q["id"] >= 600]
    replaced = [q["id"] for q in questions if str(q["g"]).startswith("v10-")]
    fingerprint = hashlib.sha256(encode(data)).hexdigest()
    ordered = sorted(questions, key=lambda q: (("single", "multi", "numeric").index(kind(q)),
                                              q["t"], q["id"]))

    def partition(numeric, size):
        ids = [q["id"] for q in ordered if (kind(q) == "numeric") == numeric]
        return [{"index": i // size + 1, "ids": ids[i:i + size]} for i in range(0, len(ids), size)]

    batches = {
        "bank_sha256": fingerprint,
        "theory": partition(False, 60),
        "numeric": partition(True, 20),
        "advanced_ids": advanced,
        "v10_ids": replaced,
    }
    counts = {k: sum(kind(q) == k for q in questions) for k in ("single", "multi", "numeric")}
    counts.update(total=len(questions), theory=counts["single"] + counts["multi"],
                  advanced=len(advanced), v10=len(replaced))
    commit = subprocess.check_output(
        ["git", "log", "-1", "--format=%H", "--", "index.html"], cwd=ROOT, text=True
    ).strip()
    if not commit:
        raise ValueError("Missing Git history for index.html")
    source_bytes = INDEX.read_bytes().replace(b"\r\n", b"\n")
    if source_bytes != subprocess.check_output(["git", "show", commit + ":index.html"], cwd=ROOT).replace(b"\r\n", b"\n"):
        raise ValueError("Uncommitted changes to index.html, source commit would be inaccurate")
    manifest = {
        "schema": "INT3209-P00-v1",
        "source": {"file": "index.html", "commit": commit,
                   "sha256": hashlib.sha256(source_bytes).hexdigest()},
        "bank_sha256": fingerprint,
        "hash_format": "SHA-256 of UTF-8 with LF newlines",
        "counts": counts,
        "blocks": {name: len(block) for name, block in data.items()},
        "missing_sources_report": "source-inventory.md",
        "id_rule": "Q[id] is question number id+1. manualTopics links use question numbers.",
        "order": "single, multi, numeric; then t, id. Batches numbered from 1 per family.",
        "flags": {"advanced_ids": "id >= 600", "v10_ids": "g starts with v10-"},
    }
    return {"bank.json": data, "batches.json": batches, "manifest.json": manifest}


if __name__ == "__main__":
    output = products()
    OUT.mkdir(parents=True, exist_ok=True)
    for filename, payload in output.items():
        (OUT / filename).write_bytes(encode(payload))
    print(output["manifest.json"]["counts"])
