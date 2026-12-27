from pathlib import Path
import json,subprocess,sys,tempfile,hashlib
ROOT=Path(__file__).resolve().parents[2]
def test_noop_build():
 with tempfile.TemporaryDirectory() as d:
  p=subprocess.run([sys.executable,str(ROOT/'tools/build/build_v16.py'),'--out',d],cwd=ROOT,text=True,capture_output=True,check=True)
  out=json.loads(p.stdout);assert out['patches']==0 and out['unchanged'] and out['html']==9
  assert len(list(Path(d).glob('*.html')))==9
def test_manifest_guard():
 m=json.loads((ROOT/'patches/v16/manifest.json').read_text(encoding='utf-8-sig'));assert not m['changes'];assert m['base_bank_sha256']
if __name__=='__main__':
 test_noop_build();test_manifest_guard();print('PASS P06 no-op build and guard')

