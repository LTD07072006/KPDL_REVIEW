#!/usr/bin/env python3
"""Build a static V16 candidate without changing V14 until patches are approved."""
from __future__ import annotations
import argparse, hashlib, json, shutil
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'index.html'; MANIFEST=ROOT/'patches/v16/manifest.json'
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 ap=argparse.ArgumentParser();ap.add_argument('--out',type=Path,default=ROOT/'dist-v16');ap.add_argument('--clean',action='store_true');a=ap.parse_args()
 m=json.loads(MANIFEST.read_text(encoding='utf-8-sig'))
 if m['base_bank_sha256']!='057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6':raise SystemExit('base SHA mismatch')
 if m['changes']:raise SystemExit('patches are proposals only, approve before applying')
 if a.out.exists() and a.clean:shutil.rmtree(a.out)
 a.out.mkdir(parents=True,exist_ok=True)
 for p in ROOT.glob('*.html'):shutil.copy2(p,a.out/p.name)
 before={p.name:sha(p) for p in ROOT.glob('*.html')}; after={p.name:sha(a.out/p.name) for p in ROOT.glob('*.html')}
 if before!=after:raise SystemExit('static copy changed')
 (a.out/'BUILD-MANIFEST.json').write_text(json.dumps({'schema':'INT3209-V16-build-v1','base':before,'patches':0},indent=2)+'\n',encoding='utf-8-sig')
 print(json.dumps({'output':str(a.out),'html':len(before),'patches':0,'unchanged':before==after},ensure_ascii=False))
if __name__=='__main__':main()

