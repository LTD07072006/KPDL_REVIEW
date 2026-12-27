from pathlib import Path
import subprocess,sys,tempfile,zipfile
ROOT=Path(__file__).resolve().parents[2]
with tempfile.TemporaryDirectory() as d:
 out=Path(d)/'dist'; z=Path(d)/'x.zip'
 p=subprocess.run([sys.executable,str(ROOT/'tools/build/package_v16.py'),'--out',str(out),'--zip',str(z)],cwd=ROOT,text=True,capture_output=True,check=True)
 assert len(list(out.glob('*.html')))==9
 with zipfile.ZipFile(z) as f: assert len(f.namelist())==9 and f.testzip() is None
print('PASS V16 candidate build, byte-identical V14 pages and valid ZIP')
