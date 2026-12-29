"""Add lesson notes and per-state figure guides to the standalone V20 site."""
import argparse
import json
from pathlib import Path
import build_v20 as prior

base = prior.base
CONTENT = base.ROOT / 'content/theory'


def read(name):
    return (CONTENT / name).read_text(encoding='utf8')


def guides(data):
    names = {i: name for i, name in enumerate(data['files'])}
    names.update({23:'09-recommender-systems', 18:'04-data-classification', 19:'07-data-clustering',
                  22:'06-distance-and-similarity', 24:'01-course-introduction'})
    lessons, figures = {}, {}
    for line in read('lessons.txt').splitlines():
        key, ref, idea, example = line.split('|')
        sources = []
        for part in ref.split(' + '):
            doc, pages = part.split('/')
            sources.append(f'{names[int(doc)]}.pdf · tr. {pages}')
        if key in lessons or not idea or not example:
            raise ValueError(key)
        lessons[key] = ['\n'.join(sources), idea, example]
    for line in read('figures.txt').splitlines():
        key, title, step, result = line.split('|')
        rows = figures.setdefault(key, [])
        if title != data['thFigs'][key][len(rows)][0] or not step or not result:
            raise ValueError((key, title))
        rows.append([step, result])
    expected = {f'{g}.{n}' for g, group in data['thBook'].items()
                for n in range(1, len(group)+1)}
    if lessons.keys() != expected or {k:len(v) for k,v in figures.items()} != {
            k:len(v) for k,v in data['thFigs'].items()}:
        raise ValueError('Incomplete coverage')
    return lessons, figures


def readings(lessons):
    result = {}
    for name in ('intro', 'foundation', 'models', 'applications', 'supplement'):
        for key, rows in json.loads(read(name + '.json')).items():
            if key in result or len(rows) < 4 or rows[-1][0] != 'Nguồn':
                raise ValueError(f'Invalid reading {key}')
            for row in rows:
                if len(row) < 2 or not all(isinstance(x, str) and x.strip() for x in row):
                    raise ValueError(f'Empty reading content {key}')
                if row[0] == '?' and len(row) != 3:
                    raise ValueError(f'Incomplete recall prompt {key}')
            if not any(row[0] == '?' for row in rows):
                raise ValueError(f'Missing recall prompt {key}')
            result[key] = rows
    if result.keys() != lessons.keys():
        raise ValueError(f'Unexpected lesson coverage {result.keys() ^ lessons.keys()}')
    return result


def build():
    site = base.ROOT / 'dist-v20'
    if not (site/'index.html').exists():
        prior.build()
    out = base.ROOT / 'dist-v21'
    if out.resolve() != out or out.is_symlink():
        raise ValueError('Unsafe output path')
    out.mkdir(exist_ok=True)
    if any(p.is_symlink() or p.name not in base.PAGES for p in out.iterdir()):
        raise ValueError('Unexpected output file')
    data = base.extract(site/'index.html')
    src = (site/'index.html').read_text(encoding='utf8')
    notes = guides(data)
    payload = json.dumps((*notes, readings(notes[0])), ensure_ascii=False, separators=(',',':')).replace('</','<\\/')
    js = 'const [lessons21,figures21,readingNotes]='+payload+'\n'+read('guide.js')+'\n'+read('intro.js')
    practice = [line.split('|') for line in read('practice.txt').splitlines()]
    if len(practice) != 24 or any(k not in notes[0] for k,_ in practice):
        raise ValueError('Practice links')
    js += '\nconst practice21='+json.dumps(practice, ensure_ascii=False)+'\n'
    end = '\nroute20()\n</script>'
    for old,new in [
        ('Bản 20','Bản 21'), ('INT3209 · V20','INT3209 · V21'),
        ('const release20=20','const release20=21'),
        ('</style>',read('guide.css')+'</style>'),
        ('<p>${c.why}</p>', '''<p>${c.why}</p><div class="steps21"><strong>Đọc lại hình</strong><p>${esc(practice21[i][1])}</p><a href="#ly-thuyet/${practice21[i][0].replace('.','/')}">Ôn lý thuyết liên quan</a></div>'''),
        (end,'\n;\n'+js+end),
        ("+esc(desc)+'</figcaption>'", "+esc(desc)+figure21(id,index)+'</figcaption>'"),
        ("""btn(esc(v),"thSwitch('"+id+"',"+j+")",index===j?'sel':'')""",
         "variant21(id,j,index,v)"),
        ("$('fig'+id).innerHTML=thPicture(id,index)",
         """const box=$('fig'+id)
 box.innerHTML=thPicture(id,index)
 box.querySelector('.thSwitch [aria-pressed="true"]')?.focus({preventScroll:true})"""),
        ("+u.body.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>'",
         "+u.body.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>'+lesson21(id)+lessonReading(id)"),
        ("const sources=u.refs.map(([j,b])=>'<li>'+esc(files[j])+'.pdf · <b>tr. '+esc(b)+'</b></li>').join('')",
         r"const sources=lessons21[id][0].split('\n').map(ref=>'<li>'+esc(ref)+'</li>').join('')"),
        ("u.change,...(thFigs[id]||[])", "u.change,...lessons21[id],...(readingNotes[id]||[]).flat(),...(figures21[id]||[]).flat(),...(thFigs[id]||[])"),
    ]:
        src = base.replace(src,old,new)
    for name in base.PAGES:
        (out/name).write_bytes(src.encode() if name=='index.html' else (site/name).read_bytes())
    if base.extract(out/'index.html') != data:
        raise ValueError('V20 data changed')
    return out


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('--zip', type=Path)
    args = cli.parse_args()
    output = build()
    if args.zip:
        base.package(output,args.zip)
    print(output)
