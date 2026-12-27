# P00 ? Baseline V14 audit

## Source decision

- Repository: `LTD07072006/KPDL_REVIEW`, local branch `main`.
- Source selected: root `index.html`.
- Source content commit: `aa7b1ecd46e218893eb38379b3ba5e53b6093a67`.
- LF-normalized SHA-256: `0642f772063ecc536bd12503fc3fd5cbc41c380a739dc4842001dc822a3ecf46`.
- The ZIP copy is not the audit source. It matches the other eight HTML pages after line-ending normalization, while `index.html` differs in the CRISP-DM SVG and related CSS already committed in the repository.
- No `dist/` tree or build step exists. The site is a static root HTML application with inline CSS and JavaScript.

## Extracted blocks

| Block | Count | Notes |
|---|---:|---|
| Q | 1,000 | IDs 0?999, unique |
| T | 16 | topic labels |
| S | 16 | topic/group metadata |
| files | 24 | source labels embedded in the app |
| manualData | 9 | exercise types |
| manualTopics | 9 | 78 linked practice IDs |
| thBook | 11 | 65 theory units |
| thFigs | 39 | 68 figure states, 21 switchable |

## Bank counts

| Type | Count |
|---|---:|
| Single choice | 560 |
| Multiple choice | 160 |
| Numeric entry | 280 |
| Theory total | 720 |
| Advanced (`id >= 600`) | 400 |
| V10 replacement (`g` starts with `v10-`) | 90 |

The deterministic batches contain 12 theory batches ? 60 and 14 numeric batches ? 20. `validate.py` proves exact ID coverage, uniqueness and type counts.

## Checks executed

```text
python tools/audit/extract.py
python tools/audit/validate.py
python tools/audit/runtime.py
```

`validate.py` result: `PASS IDs=1000 unique; types=560/160/280; theory=12x60; numeric=14x20; advanced=400; v10=90`.

The browser audit ran two independent series of 100 normal and 100 advanced exams using isolated Chrome contexts and seed 3209. All 200 exams met the 55-ID, 15 numeric, 32 single, 8 multiple and 70-point contract. It also covered answer grading boundaries, draft resume, recent-history cap 50 and the two localStorage keys. This is a runtime/contract check, not academic answer verification.

Source inventory checked 16/16 Git blobs, nine HTML scripts with `node --check`, and relative local links. The 24 PDFs, `KPDL_On tap.docx`, strategy Markdown, original Entropy/Gini images and Google Docs access are absent or unverified in this checkout. Academic source coverage therefore remains open for P01?P04.

## P00 boundary

No question, answer, explanation, source citation, route or production artifact was edited during P00. Audit scripts and reports are additive. Production deployment was not run. A later Pages workflow currently uploads `.` and would expose audit files if these reports are pushed to `main`, so production artifact scoping is a release blocker for P09/P19.

## Handoff

P01?P04 can start from this baseline and `bank_sha256` `057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6`. Each worktree must record its starting SHA and write only its assigned audit directory.
