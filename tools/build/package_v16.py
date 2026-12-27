from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import argparse, json, hashlib
PAGES='index.html dm01.html ly-thuyet.html bo-02.html bo-03.html bo-08.html bo-09.html bo-10.html bo-cu.html'
ROOT=Path(__file__).resolve().parents[2]
def build(out):
 out=Path(out).resolve(); out.mkdir(parents=True,exist_ok=True)
 if out==ROOT or out in ROOT.parents: raise ValueError('dedicated output required')
 for n in PAGES.split():
  src=ROOT/n; dst=out/n; dst.write_bytes(src.read_bytes())
 before={n:hashlib.sha256((ROOT/n).read_bytes()).hexdigest() for n in PAGES.split()}
 after={n:hashlib.sha256((out/n).read_bytes()).hexdigest() for n in PAGES.split()}
 assert before==after
 (out/'BUILD-MANIFEST.json').write_text(json.dumps({'schema':'INT3209-V16-candidate','changes':0,'html':before},ensure_ascii=False,indent=2)+'\n',encoding='utf8')
 return out
def package(site,dest):
 site=Path(site); dest=Path(dest)
 with ZipFile(dest,'w',ZIP_DEFLATED) as z:
  for n in PAGES.split(): z.write(site/n,n)
  z.testzip()
if __name__=='__main__':
 ap=argparse.ArgumentParser();ap.add_argument('--out',default='dist-v16');ap.add_argument('--zip');a=ap.parse_args();site=build(a.out);package(site,a.zip) if a.zip else None;print(site)
