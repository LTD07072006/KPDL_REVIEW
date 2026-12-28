"""Reproduce the ZIP from a clean Git archive and collect audit logs from that copy."""
import hashlib
import io
from pathlib import Path
import subprocess
import sys
import tempfile
from zipfile import ZipFile

root=Path(__file__).resolve().parents[2]
reports=root/'reports/v20'
sha=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip()
name='INT3209-KPDL-1000-v20.zip'
summary=[sha]
failed=[]
with tempfile.TemporaryDirectory() as tmp:
    site=Path(tmp)/'repo'
    with ZipFile(io.BytesIO(subprocess.check_output(['git','archive','--format=zip',sha],cwd=root))) as z:
        z.extractall(site)
    def run(*args):
        res=subprocess.run(args,cwd=site,capture_output=True)
        out=(res.stdout+res.stderr).decode('utf8','replace').replace(str(site),'.')
        line=('FAIL' if res.returncode else 'PASS')+' '+args[1 if args[0]=='node' else 2]
        print(line,flush=True)
        summary.append(line)
        if 'tests/regression/audit20.py' in args or 'tests/regression/release20.py' in args:
            summary.append(out.strip())
        if res.returncode:
            failed.append(line)
            print(out[-900:],flush=True)
    def py(*args):
        run(sys.executable,'-B',*args)
    py('tools/build/build_v20.py','--zip','../'+name)
    data=(site.parent/name).read_bytes()
    assert data==(root.parent/name).read_bytes(), 'ZIP differs from candidate'
    summary.append('Identical ZIP SHA-256 '+hashlib.sha256(data).hexdigest())
    for test in ('fixed19','oral19','stats18','schedule18','sim17'):
        run('node','tests/regression/'+test+'.cjs')
    py('tests/regression/test_p09_runtime.py','v20')
    for test in ('audit20','exams','ui','study18','sim17','visual17','release20'):
        py('tests/regression/'+test+'.py','dist-v20')
    for report in ('EXAMS.md','DISTRIBUTION.md'):
        path=site/'reports/v20'/report
        if path.is_file():
            (reports/report).write_bytes(path.read_bytes())
    (reports/'clean-run.txt').write_bytes(('\n'.join(summary)+'\n').encode())
    if failed:
        raise SystemExit(str(failed))
