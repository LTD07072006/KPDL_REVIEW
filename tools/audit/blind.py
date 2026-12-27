"""Export only the original problem and references, one JSON object per line."""
import argparse
import json
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parents[2] / "audits/v15/base"


def rows(family, number):
    batches = json.loads((BASE / "batches.json").read_bytes())[family]
    if not 1 <= number <= len(batches):
        raise ValueError(f"Expected batch 1..{len(batches)}")
    questions = json.loads((BASE / "bank.json").read_bytes())["Q"]
    for i in batches[number - 1]["ids"]:
        q = questions[i]
        yield {key: q[key] for key in ("id", "q", "o", "b", "image", "ref")}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("family", choices=["theory", "numeric"])
    parser.add_argument("batch", type=int)
    args = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    for row in rows(args.family, args.batch):
        print(json.dumps(row, ensure_ascii=False))
