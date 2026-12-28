"""Extend verified V16 in temporary storage. Preserve existing IDs and routes."""
import argparse
import json
import tempfile
from pathlib import Path
import build_v16 as base

OUT = base.ROOT / 'dist-v17'


def read(path):
    return (base.ROOT / 'content' / path).read_text(encoding='utf8')


def extend(src, data, key, folder, count):
    additions = json.loads(read(folder + '/new.json'))
    assert sum(map(len, additions.values())) == count
    units = data[key]
    assert units.keys() == additions.keys()
    for group, new in additions.items():
        assert new and all(u['title'] and u['refs'] for u in new)
        units[group].extend(new)
    marker = 'const ' + key + '='
    start = src.index(marker) + len(marker)
    _, stop = json.JSONDecoder().raw_decode(src, start)
    encoded = json.dumps(units, ensure_ascii=False, separators=(',', ':'), allow_nan=False)
    return src[:start] + encoded.replace('</', '<\\/') + src[stop:]


def integrate(src, data):
    src = extend(src, data, 'thBook', 'lessons', 12)
    src = extend(src, data, 'manualData', 'examples', 9)
    css = '#nav{flex-wrap:wrap}.review17{overflow-wrap:anywhere;margin:12px 0}.review17 button{white-space:normal}'
    js = ''
    for module in ('visual', 'sim'):
        css += '\n' + read(f'{module}/{module}.css')
        js += '\n;' + read(f'{module}/{module}.js')
    js += '\n;' + read('links/review.js')
    route = """function openManualLink(){
 if(typeof location!=='undefined'){
  const visual=location.hash.match(/^#doc-hinh[/]([1-9]|1[0-9]|2[0-4])$/)
  if(visual)return visual17(+visual[1]-1)
  if(location.hash==='#mo-phong')return sim17()
 }"""
    end = '\nopenManualLink()\n</script>'
    src = base.replace(src, end, js + end)
    for old, new in [
        ('Bản 14','Bản 17'), ('INT3209 · V16','INT3209 · V17'),
        ("'Ôn tập lý thuyết'].map","'Ôn tập lý thuyết','Đọc hình','Mô phỏng'].map"),
        ("'theory()'][i]","'theory()','visual17()','sim17()'][i]"),
        ('function openManualLink(){', route),
        ("((p!==4&&location.hash", "((p!==6&&location.hash.startsWith('#doc-hinh'))||(p!==7&&location.hash==='#mo-phong')||(p!==4&&location.hash"),
        ("badge+mine+notes+", "badge+mine+notes+(x.ok?'':links17(q))+"),
        ('<div class="mrefs"><b>Đối chiếu công thức', '$'+'{back17("M",g,i+1)}<div class="mrefs"><b>Đối chiếu công thức'),
        ("'<div class=\"mrefs\"><b>Đối chiếu theo", "back17('L',g,n)+'<div class=\"mrefs\"><b>Đối chiếu theo"),
        ('indexOf(first[g-1][i])','indexOf(first[g-1][i]??[361,364,619,383,379,374,433,411,416][g-1])'),
        ('</style>',css+'\n</style>'),
    ]:
        src = base.replace(src, old, new)
    return src


def build():
    if OUT.is_symlink():
        raise ValueError('Unsafe output directory')
    OUT.mkdir(exist_ok=True)
    if any(p.name not in base.PAGES or p.is_symlink() for p in OUT.iterdir()):
        raise ValueError('Use dedicated output')
    with tempfile.TemporaryDirectory() as tmp:
        site = Path(tmp)
        base.build(site)
        index = site/'index.html'
        data = base.extract(index)
        index.write_bytes(integrate(index.read_text(encoding='utf8'), data).encode())
        if base.extract(index) != data:
            raise ValueError('Data round trip failed')
        for page in base.PAGES:
            (OUT/page).write_bytes((site/page).read_bytes())


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('--zip', type=Path)
    args = cli.parse_args()
    build()
    if args.zip:
        base.package(OUT, args.zip)
