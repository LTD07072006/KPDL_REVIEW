# P05 ? Academic audit merge

Baseline is root `index.html`, source content commit `3395e55226efc4fd6f54d898baebd9289a8637a9`, bank SHA `057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6`.

## 1,000 status records

- `QUESTION_ISSUES.json` has 1000 unique IDs.
- `needs_source`: 995
- `issue`: 5 actionable P03 S2 records
- No S0/S1/S3 was proven in P01?P04.
- Key agreement, runtime checks and structural checks are evidence about the implementation and stored answer, not academic source verification.

## Priority order

| Priority | IDs | Owner | Action |
|---|---|---|---|
| S0 | 0 | A | None proven |
| S1 | 0 | B/C | None proven |
| S2 | 287, 466, 557, 720, 918 | D | P08 rewrite or replace after P07 dependency review |
| S3 | 0 | D | Defer style cleanup |

P01 independently reasoned 720/720 and matched stored keys, with all 720 still marked `needs_source`. P02 recomputed 280/280 within 0.0005 and mutated-key tests passed, with PDF/formula assumptions still open. P03 screened all 499,500 pairs and manually reviewed 99 candidates. P04 built the 24-source matrix and added primary-source research for FP-tree, DBSCAN and ROC, but class PDFs remain missing.

## Release boundary

No academic patch is applied in P05. The five S2 records are proposals only. P07 requires source evidence before any key, stem, explanation or source field is changed. P08 must rerun the duplicate scan and preserve type, topic, difficulty pool and shared-data dependencies.
