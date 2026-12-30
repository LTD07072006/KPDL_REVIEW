"""P40, run with python -B tools/audit/academic25.py after building. Requires PyMuPDF."""
from pathlib import Path
from collections import Counter
import hashlib
import json
from math import isclose, log2, ceil, sqrt, dist
import re
from statistics import median, mean
import unicodedata
import pymupdf

ROOT = Path(__file__).resolve().parents[2]
AUDIT = ROOT / "audits/v15"
OUT = ROOT / "reports/v25"
BASE = "9a37be6af801eb457de10df3547287c66643aac0"


def digest(value):
    return hashlib.sha256(json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def choices():
    # Source order before runtime randomisation. Includes true and false prompts.
    result = {288: "ABD", 558: "C"}
    for start, keys in [
        (1001, "A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B"),
        (1033, "ADE AD ABD ABD AD ABD BCD DE"),
        (1041, "A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B"),
        (1093, "DE CDE BCD ABC AE ADE CD BC ABC AE ADE CDE BC ABC ABE DE CDE BC"),
        (1181, "A D C B A D C B A D C B A D C B A D C B A D C B A D C B A D C B"),
        (1213, "ADE CD BCD ABC AE DE CD BCD"),
        (1221, "A D C B A D C B A D C B A D C B A D C B A D C B BCD AB ABE DE CDE BCD"),
    ]:
        result.update(enumerate(keys.split(), start))
    return {i: ["ABCDE".index(k) for k in s] for i, s in result.items()}


# Fifth option to select, including when asked for incorrect claims.
FIFTH = {4, 8, 12, 28, 32, 48, 60, 64, 84, 108, 112, 128, 152, 172, 316,
         502, 518, 526, 530, 539, 544, 569, 640, 642, 665, 668, 693, 715, 740,
         767, 793, 806, 838, 868, 882, 915, 918, 942, 943, 990}


def numeric():
    # An alternative solver for revised V14 items and all additions in P34.
    points = [1, 2, 3, 5, 6, 8, 11, 12, 13, 14]

    def connected(e):
        core = [p for p in points if sum(abs(p-x) <= e for x in points) >= 4]
        return (all(any(abs(p-x) <= e for x in core) for p in points)
                and all(y-x <= e for x, y in zip(core, core[1:])))

    def auc(x):
        return sum((a>b)+0.5*(a==b) for a in (9,x) for b in (7,4))/4

    def width(w):
        return 1+(w+2-5)//3

    result = {467: next(e for e in range(1, 15) if connected(e)),
              721: max(120*i/(48*60) for i in range(49)),
              919: next(x for x in range(1, 10) if max(x,2)>max(2,5))}
    pairs = [
        (44-7-9-12, median([11,9,12,16])),
        (4/(9+7-4), next(i for i in range(50) if (4+i)/(12+i)>=.6)),
        (6*(35-20)/60-2, 20+60*7/6),
        (ceil(73*.18), max(i for i in range(100) if 15/(73+i)>=.18)),
        ((30/60)/(80/240), next(i for i in range(61) if i*240>1.6*60*80)),
        (72/(72+12+12), ceil(.9*48)-36),
        (sum((x-mean([1,4,7,8]))**2 for x in [1,4,7,8]), 6*5-20),
        (3/8, ceil(.6*8)-3),
        (11-(7+4*.8), 11+(15.8-11)/.4),
        ((7-2)/3, 3*3+2),
        (1-6*4/60, (1-.8)*60/6),
        (dist((-2,3),(4,11)), 3+sqrt(61-36)),
        ((2*.2+1+.6)/4, (1+.6-2*.4)/(.4-.2)),
        ((60-72)/8, (60-72)/-2),
        (125*.4, 60/.4),
        (35+32-51, 80-29-35+14),
        (36/45, next(i for i in range(100) if (36+i)/(45+i)>=.9)),
        (2*18*6/24**2, next(i for i in range(12) if 2*i*(24-i)*9==4*24**2)),
        (70/100, 100-100*.6),
        (.21/(.21+.07), (.6/.4)*.07/.3),
        (4/17, 4*4-12),
        ((8+12+8)/7, 5*7-8-12),
        (min(abs(x-5) for x in [1,6,9]), max(x for x in range(15) if min(abs(x-1),abs(x-6))<abs(x-9))),
        (auc(4), next(x for x in range(11) if auc(x)==1)/10),
        ((4+9)/2-(4*3+9*2)/5, (8*5-4*3)/2),
        (sum(abs(x-3)<=2 for x in (0,2,3,5,9)),
         max(sorted(abs(x-p) for x in (0,3,5,9))[2] for p in (3,5))),
        ((12-3)/12, 3/(1-.8)),
        ((12-6)/3/4, 3*4*1.5-5-7),
        (24+1.5*(24-12), (47+1.5*12)/2.5),
        (width(17), next(x for x in range(32) if width(x)==6)),
        ((8*.5+2)*.25+2, (5-2)/(8*.5+2)),
        (3*log2(80/10), 160*10/80-10),
        (12-3+1, 12+1-9),
        (3*4-2, max(x for x in range(15) if 12-2*x>=6)),
        ((1+.5)/(1+.6), max(i for i,w in enumerate([1,.6,.5,.4],1) if (1+w)/1.6>=.93))
    ]
    assert len(pairs) == 35
    result.update(enumerate([x for pair in pairs for x in pair],1111))
    return result


def terms(text):
    tokens = re.findall(r"[^\W\d_]{3,}", unicodedata.normalize("NFC",text).casefold())
    return set(tokens)-set("của với trong một các cho những này thể được cách khi không trên đến theo bằng liệu điều sinh".split())


def read_sources(files, rows):
    docs = {}
    root = ROOT.parent / "Tai-lieu-KPDL"
    for path in root.glob("*.pdf"):
        name = path.stem if path.stem in files else re.sub(r"^\d+-", "", path.stem)
        if name in files:
            docs[name] = pymupdf.open(path)
    cache = {}
    records = []
    try:
        for q in rows:
            cited, missing, words = [], [], set()
            for ref in q["ref"]:
                name, span = ref.split(".pdf · tr. ")
                if name not in docs:
                    missing.append(files.index(name))
                    continue
                cited.append(files.index(name))
                for part in span.split(","):
                    pair = list(map(int,part.split("–")))
                    assert 1 <= pair[0] <= pair[-1] <= len(docs[name]), ref
                    for p in range(pair[0],pair[-1]+1):
                        if (name,p) not in cache:
                            cache[name,p] = terms(docs[name][p-1].get_text())
                        words.update(cache[name,p])
            assert cited and sorted(set(cited+missing)) == sorted(q["docs"])
            overlap = words & terms(" ".join([q["q"], *q["o"]]))
            records.append(dict(pdf=cited, missing=missing, shared=sorted(overlap)[:5]))
    finally:
        for doc in docs.values():
            doc.close()
    return records, len(cache)


def run():
    html = (ROOT/"dist-v23/index.html").read_text("utf8")
    rows, _, _, files = json.JSONDecoder().raw_decode(html.split("const [Q,T,S,files]=",1)[1])[0]
    rows = rows[:1250]
    assert [q["id"] for q in rows] == list(range(1250))
    old = json.loads((AUDIT/"base/bank.json").read_bytes())["Q"]
    blind = {x["id"]:x for x in map(json.loads,(AUDIT/"numeric/blind.jsonl").read_text("utf8").splitlines())}
    history = {x["id"]:x for x in json.loads((AUDIT/"QUESTION_ISSUES.json").read_bytes())}
    keys, values = choices(), numeric()
    sources, pages = read_sources(files, rows)
    records = []
    for i,q in enumerate(rows):
        n = i+1
        if n in keys:
            check, method = keys[n], "review25"
        elif n in values:
            check, method = values[n], "solve25"
        else:
            assert q["q"]==old[i]["q"] and q["b"]==old[i]["b"] and q["image"]==old[i]["image"], n
            if q["o"]:
                assert old[i]["o"] == q["o"][:4]
                check = history[i]["independent_answer"] + ([4] if n in FIFTH else [])
                method = "P01+E" if len(q["o"])==5 else "P01"
            else:
                check, method = blind[i]["raw"], "P02"
        if q["o"]:
            assert len(q["why"]) == len(set(q["o"])) == len(q["o"])
            assert all(x.strip() for x in q["why"])
            ok = sorted(check) == sorted(q["a"])
        else:
            assert q["formula"] and q["steps"] and all(step.strip() for step in q["steps"]), n
            ok = isclose(check, q["a"], abs_tol=1e-9, rel_tol=1e-10)
        records.append(dict(id=i, method=method, expected=check, match=ok, **sources[i]))
    print(digest(rows),pages,Counter(r['method'] for r in records),
          sum(bool(r['missing']) for r in records),sum(not r['shared'] for r in records))
    errors = [(r["id"]+1,r["expected"],rows[r["id"]]["a"]) for r in records if not r["match"]]
    if errors:
        raise ValueError(errors)
    OUT.mkdir(parents=True, exist_ok=True)
    payload = dict(base=BASE, digest=digest(rows), pages=pages, rows=records)
    (OUT/"audit.json").write_bytes((json.dumps(payload, ensure_ascii=False,separators=(',',':'))+"\n").encode())


if __name__ == "__main__":
    run()
