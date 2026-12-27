# V16 candidate release notes

This candidate contains no academic content patch. P07 and P08 remain blocked on the missing class PDFs and source review.

- Source baseline is V14 commit `7d2a7cc5e66540bbf6d6441572f33400f5300b91`.
- HTML pages are copied byte-for-byte into `dist-v16`.
- No production deploy was performed.
- Rollback is the existing V14 repository commit.

Run `python tools/build/package_v16.py --out dist-v16 --zip INT3209-KPDL-V16-candidate.zip`.
