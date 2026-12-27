"""Validate P00 shape, partition invariants and exact reproducibility from source."""
import json
import math
import sys

sys.dont_write_bytecode = True
from extract import OUT, encode, products


def check(condition, message):
    if not condition:
        raise ValueError(message)


def validate(bank, batches):
    questions = bank["Q"]
    check(len(questions) == 1000, "Unexpected V14 total")
    check(len(bank["files"]) == 24 and len(bank["T"]) == len(bank["S"]) == 16, "Reference shape")
    groups = [[], [], []]
    for i, q in enumerate(questions):
        check(type(q["id"]) is int and q["id"] == i, f"ID mismatch at position {i}")
        check(q["q"].strip() and 0 <= q["t"] < 16, f"Stem/topic {i}")
        check(q["docs"] and all(0 <= d < 24 for d in q["docs"]), f"Source {i}")
        choices, answer = q["o"], q["a"]
        if choices:
            check(len(choices) == len(q["why"]) == 4, f"Option structure {i}")
            check(1 <= len(answer) <= 3 and len(set(answer)) == len(answer)
                  and all(type(a) is int and 0 <= a < 4 for a in answer), f"Key shape {i}")
            groups[int(len(answer) > 1)].append(i)
        else:
            check(choices == [] and type(answer) in (float, int) and math.isfinite(answer),
                  f"Numeric shape {i}")
            groups[2].append(i)

    check([len(g) for g in groups] == [560, 160, 280], "V14 type counts")
    check([sum(i < 600 for i in g) for g in groups] == [336, 96, 168], "First 600")
    check(batches["advanced_ids"] == list(range(600, 1000)), "Advanced flag")
    v10 = [q["id"] for q in questions if str(q["g"]).startswith("v10-")]
    check(batches["v10_ids"] == v10 and len(v10) == 90 and sum(i < 600 for i in v10) == 54,
          "V10 flag")
    for group in groups:
        group.sort(key=lambda i: (questions[i]["t"], i))
    combined = []
    for name, count, size, expected in (
        ("theory", 12, 60, groups[0] + groups[1]), ("numeric", 14, 20, groups[2])
    ):
        items = batches[name]
        check(len(items) == count, name)
        for index, batch in enumerate(items):
            check(batch["index"] == index + 1 and
                  batch["ids"] == expected[index * size:(index + 1) * size], f"{name} {index+1}")
            combined.extend(batch["ids"])
    check(sorted(combined) == list(range(1000)), "ID union")


def main():
    expected = products()
    actual = {}
    for filename, payload in expected.items():
        data = (OUT / filename).read_bytes().replace(b"\r\n", b"\n")
        check(data == encode(payload), f"Stale or modified {filename}")
        actual[filename] = json.loads(data)
    validate(actual["bank.json"], actual["batches.json"])
    print("PASS all eight blocks, 1000 unique IDs, 560/160/280, 12x60 + 14x20, advanced 400, V10 54+36")


if __name__ == "__main__":
    main()
