from pathlib import Path
import tempfile,sys,zipfile
root=Path(__file__).resolve().parents[2]
sys.dont_write_bytecode=True
sys.path.insert(0,str(root/'tools/build'))
from build_v16 import build,package,PAGES

def test_zip():
    with tempfile.TemporaryDirectory() as d:
        site=Path(d)/'site'
        build(site)
        z=Path(d)/'check.zip'
        package(site,z)
        with zipfile.ZipFile(z) as archive:
            assert archive.namelist()==PAGES and archive.testzip() is None
            for page in PAGES:
                assert archive.read(page)==(root/'dist-v16'/page).read_bytes()
        print('PASS ZIP allowlist, CRC and all 9 pages')

if __name__=='__main__':
    test_zip()
