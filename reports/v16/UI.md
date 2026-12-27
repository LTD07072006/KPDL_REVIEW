# P09 UI regression report

## Scope

Independent Playwright checks in `tests/regression/ui.py`. The script takes the site directory as `argv[1]`, opens the HTML directly via file://, and launches Chromium with `offline=True`. It runs each check on 1280x900 desktop and 390x844 mobile contexts.

## Source under dry run

Commit SHA `7d2a7cc5e66540bbf6d6441572f33400f5300b91` (source tree). The nine pages tested are `index.html`, `dm01.html`, `ly-thuyet.html`, `bo-02.html`, `bo-03.html`, `bo-08.html`, `bo-09.html`, `bo-10.html`, and `bo-cu.html`.

## Method and coverage

- Opens all nine pages offline in both viewports and checks visible non-empty content and no horizontal overflow.
- Opens deep links for all manual and theory routers, including a figure gallery route.
- Walks every worked example and checks title, formula, worked steps, result, references, and mini-practice. Count verified as 50.
- Walks every theory self-check, tests wrong-answer explanations, lock state, retry reset, and correct verdict. Count verified as 65.
- Exercises question-bank lesson, file, type, state, and text filters.
- Exercises immediate grading, missing-answer feedback, locking after grading, submission score, retry, and re-grading.
- Prints SHA-256 for all nine input files and exits non-zero on any failure.

## Dry-run result

`python -X utf8 tests/regression/ui.py .` completed successfully with Chromium 159.0.8154.6.

| viewport | examples | self checks | result |
|---|---:|---:|---|
| 1280x900 | 50/50 | 65/65 | PASS |
| 390x844 | 50/50 | 65/65 | PASS |

Total page-context runs 18, plus 6 deep-link checks and the complete interaction flow in each viewport. No page errors or failed network requests were observed.

## Gaps and limits

Final rerun on dist-v16 passed on both viewports, SHA-256 8f9079892ddbb53f66a138f8760324f565b0ec16bd485d392eb886054edfb743. Random exam generation, all 330+ exam seeds, and legacy V14 migration are outside this UI-only suite. Browser engine coverage is Chromium only. There is no local server. The example and theory traversals use browser DOM clicks and compare against embedded data, so they do not establish academic correctness. The bank test uses question #1 and checks persistence after reload. Source index.html SHA-256 is 2b027c072f5dde46e1a79f50a5dcc874e244dc8c3a89334102a417ec053764f3.
