from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

PAGES='index.html dm01.html ly-thuyet.html bo-02.html bo-03.html bo-08.html bo-09.html bo-10.html bo-cu.html'.split()

def package(site,dest):
    with ZipFile(dest,'w') as z:
        for page in PAGES:
            z.writestr(ZipInfo(page),(site/page).read_bytes(),compress_type=ZIP_DEFLATED)
    with ZipFile(dest) as z:
        assert z.testzip() is None and z.namelist()==PAGES
