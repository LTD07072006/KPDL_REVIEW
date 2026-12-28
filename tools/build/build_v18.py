"""Rebuild V17 from source, then add local learning tools to an isolated V18."""
import argparse
import tempfile
from pathlib import Path
import build_v17 as prior

base = prior.base
OUT = base.ROOT / 'dist-v18'


def integrate(src):
    js, css = [], []
    for path in ['study/record', 'study/schedule', 'study/stats', 'cards/cards']:
        js.append(prior.read(path+'.js'))
        if path != 'study/record':
            css.append(prior.read(path+'.css'))
    end = '\nopenManualLink()\n</script>'
    for old, new in [
        ('Bản 17', 'Bản 18'), ('INT3209 · V17', 'INT3209 · V18'),
        ("key='int3209.quiz.v16'", "key='int3209.quiz.v18'"),
        ("const data=localStorage.getItem(key) ||", "const data=localStorage.getItem(key) || localStorage.getItem('int3209.quiz.v16') ||"),
        ("const thKey='int3209.theory.reader.14'", "const thKey='int3209.theory.reader.18'"),
        ("localStorage.getItem(thKey)||", "localStorage.getItem(thKey)||localStorage.getItem('int3209.theory.reader.14')||"),
        ("'Mô phỏng'].map", "'Mô phỏng','Ôn cá nhân','Lịch ôn','Thẻ học'].map"),
        ("'sim17()'][i]", "'sim17()','stats18()','schedule18()','cards18()'][i]"),
        ('function screen(p,html,top=true){', 'function screen(p,html,top=true){track18(p===10?{}:null);'),
        (' grade(x);play(false);', ' flush18();grade(x);record18(x);play(false);'),
        ('s.items.forEach(x=>{if(x.ok===undefined)grade(x)})',
         'flush18();s.items.forEach(x=>{if(x.ok===undefined){grade(x);record18(x)}});saveStudy18()'),
        ('const split=q.q.lastIndexOf', 'if(lock)reveal18(x)\n const split=q.q.lastIndexOf'),
        (',top);refresh()}', ',top);if(!lock)track18(x);refresh()}'),
        ("thShown=true;thState[id]", "recordSelf18(id);thShown=true;thState[id]"),
        ("function thRetry(){", "function thRetry(){track18({});"),
        ("thGallery(mode==='wrong')}</section></div></div>`)",
         "thGallery(mode==='wrong')}</section></div></div>`);if(reading)track18({})"),
        ("'+buttons+btn('Tự kiểm tra mục ", "'+buttons+formulaLink18(q)+btn('Tự kiểm tra mục "),
        ('</style>', '\n'.join(css)+'\n</style>'),
        (end, '\n;\n' + '\n;\n'.join(js) + end),
    ]:
        src = base.replace(src,old,new)
    return src


def build():
    if OUT.is_symlink() or OUT.resolve() != OUT:
        raise ValueError('Unsafe output directory')
    OUT.mkdir(exist_ok=True)
    if any(p.name not in base.PAGES or p.is_symlink() for p in OUT.iterdir()):
        raise ValueError('Use dedicated output')
    with tempfile.TemporaryDirectory() as tmp:
        site = Path(tmp)
        base.build(site)
        index = site/'index.html'
        data = base.extract(index)
        v17 = prior.integrate(index.read_text(encoding='utf8'), data)
        index.write_bytes(integrate(v17).encode())
        if base.extract(index) != data:
            raise ValueError('V17 data changed')
        for page in base.PAGES:
            (OUT/page).write_bytes((site/page).read_bytes())


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('--zip', type=Path)
    args = cli.parse_args()
    build()
    if args.zip:
        base.package(OUT,args.zip)
