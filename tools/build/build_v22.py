"""Build focused revision from the previous reproducible site."""
import argparse
import json
from pathlib import Path
import build_v21 as prior

base = prior.base
focus = base.ROOT / 'content/focus'


def read(name):
    return (focus/name).read_text(encoding='utf8')


def validate(chapters, data):
    if [c['g'] for c in chapters] != list(range(1,12)):
        raise ValueError('Expected nine chapters and two supplements')
    visited = set()

    def visit(g, path):
        if g in path or g not in range(1,12):
            raise ValueError(f'Invalid dependency {path} -> {g}')
        if g not in visited:
            for parent in chapters[g-1]['prereq']:
                visit(parent, path+[g])
            visited.add(g)

    for c in chapters:
        g = c['g']
        visit(g, [])
        lessons = {f'{g}.{i+1}' for i,_ in enumerate(data['thBook'][str(g)])}
        if len(c['points']) < 4 or len(c['traps']) < 4:
            raise ValueError(f'Incomplete chapter {g}')
        for item in c['points']+c['traps']:
            if item['lesson'] not in lessons:
                raise ValueError(item)
        if any(type(t['correct']) is not bool for t in c['traps']):
            raise ValueError(f'Invalid key {g}')


def build():
    site = prior.build()
    data = base.extract(site/'index.html')
    chapters = json.loads(read('chapters.json'))
    validate(chapters,data)
    payload = json.dumps(chapters,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    js = 'const chapters22='+payload+';\n'+';\n'.join(read(x+'.js') for x in ['math','a','b','focus'])
    src = (site/'index.html').read_text(encoding='utf8')
    end = '\nroute20()\n</script>'
    for old,new in [
        ('Bản 21','Bản 22'), ('INT3209 · V21','INT3209 · V22'),
        ('const release20=21','const release20=22'),
        ('</style>',read('focus.css')+'</style>'),
        (end,'\n;\n'+js+end),
        ("[0,'Tổng quan','home()'],", """[0,'Tổng quan','home()'],[14,'Ôn trọng tâm',"location.hash='#trong-tam'"],"""),
        ('  const h=location.hash\n',"""  const h=location.hash
  if(h==='#trong-tam'||h.startsWith('#trong-tam/'))return focus22(h)
"""),
        ('<div id="studyPanel">','<a class="return20" href="#trong-tam">Bản đồ kiến thức và 12 dạng bài →</a><div id="studyPanel">'),
    ]:
        src = base.replace(src,old,new)
    out = base.ROOT/'dist-v22'
    if out.resolve()!=out or out.is_symlink():
        raise ValueError('Unsafe output path')
    out.mkdir(exist_ok=True)
    if any(p.is_symlink() or p.name not in base.PAGES for p in out.iterdir()):
        raise ValueError('Unexpected output file')
    for name in base.PAGES:
        (out/name).write_bytes(src.encode() if name=='index.html' else (site/name).read_bytes())
    if base.extract(out/'index.html') != data:
        raise ValueError('V21 data changed')
    return out


if __name__=='__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('--zip',type=Path)
    args = cli.parse_args()
    output = build()
    if args.zip:
        base.package(output,args.zip)
    print(output)
