from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

PAGES='index.html dm01.html ly-thuyet.html'.split()
LEGACY_PAGES='index.html dm01.html ly-thuyet.html bo-02.html bo-03.html bo-08.html bo-09.html bo-10.html bo-cu.html'.split()

def package(site,dest):
    entries=[]
    motion_dir=site/'assets/motion'
    with ZipFile(dest,'w') as z:
        for page in PAGES:
            z.writestr(ZipInfo(page),(site/page).read_bytes(),compress_type=ZIP_DEFLATED)
            entries.append(page)
        if motion_dir.is_dir():
            for p in sorted(motion_dir.iterdir()):
                if p.is_file() and not p.is_symlink():
                    arc='assets/motion/'+p.name
                    z.writestr(ZipInfo(arc),p.read_bytes(),compress_type=ZIP_DEFLATED)
                    entries.append(arc)
    with ZipFile(dest) as z:
        assert z.testzip() is None and z.namelist()==entries
