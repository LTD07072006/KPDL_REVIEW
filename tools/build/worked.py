"""Compile the DOCX exercise companion into the existing offline manual."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / 'content' / 'worked'

# One-based guide within the same DOCX group for each short example.
RELATED = [
    [1, 2, 1, 1, 1, 2], [1, 1, 1, 2, 1], [1, 2, 2, 3, 3],
    [1, 2, 3, 1], [1, 6, 2, 2, 2, 6, 3, 4, 5, 5, 4],
    [1, 3, 2, 4, 6, 6, 5, 5, 7, 7, 2], [1, 2, 3, 4, 4, 3],
    [1, 2, 1, 1, 3, 3, 2], [1, 2, 3, 1],
]


def read(name):
    return (ROOT / name).read_text(encoding='utf8')


def integrate(src, data, replace):
    rows = [[] for _ in RELATED]
    lessons = {f'{g}.{i+1}' for g, units in data['thBook'].items() for i in range(len(units))}
    for name in ('stats', 'prep', 'class', 'more'):
        for item in json.loads(read(name + '.json')):
            group = item['group']
            assert 1 <= group <= 9 and item['lesson'] in lessons, item['title']
            assert all(item[k].strip() for k in ('title','goal','problem','answer','check','source'))
            assert '.pdf' in item['source']
            for field, minimum, width in [('steps',3,3), ('traps',2,2), ('table',2,len(item['table'][0]))]:
                assert len(item[field]) >= minimum, item['title']
                for row in item[field]:
                    assert len(row) == width and all(str(x).strip() for x in row), item['title']
            prompt, answer, why = item['quiz']
            assert prompt and why and isinstance(answer,(float,int)), item['title']
            rows[group-1].append(item)
    checks = dict(line.split('|', 1) for line in read('checks.txt').splitlines())
    for g, links in enumerate(RELATED, 1):
        assert len(links) == len(data['manualData'][str(g)])
        for i, target in enumerate(links, 1):
            assert 1 <= target <= len(rows[g-1]) and checks[f'{g}.{i}']
    payload = json.dumps([rows, RELATED, checks], ensure_ascii=False,
                         allow_nan=False, separators=(',', ':')).replace('</','<\\/')
    js = 'const [workedGroups,workedMap,workedChecks]=' + payload + '\n' + read('guide.js')
    marker = '\nroute20()\n</script>'
    for old, new in [
        ('</style>', read('guide.css')+'\n</style>'),
        (marker, '\n;\n'+js+marker),
        ('  const h=location.hash\n', """  const h=location.hash
  const worked=h.match(/^#bai-tap[/]([1-9])[/]([1-9][0-9]*)$/)
  if(worked)return workedGuide(+worked[1],+worked[2]-1)
"""),
        (" $('manualHits').innerHTML=s?", " if(s)out+=workedSearch(matchKey,s)\n $('manualHits').innerHTML=s?"),
        ('<div class="mpills">${pills}</div>', '<div class="mpills">${pills}</div>${workedLink(g,i)}'),
        ('${esc(u.trap)}</div>', '''${esc(u.trap)}</div>
 <div class="workLink"><b>Kiểm tra lại</b><p>${esc(workedChecks[g+'.'+(i+1)])}</p></div>'''),
        ('const cited=u.refs.map(', 'const cited=u.refs.filter(([id])=>![0,4].includes(id)).map('),
        ('Phần I của đề cương · 9 dạng · ${count} ví dụ có lời giải',
         'KPDL_On tap.docx · 9 nhóm · ${count} ví dụ ngắn · ${workedGroups.flat().length} bài giải chi tiết'),
        ("${lesson(s.lesson)}</div>\n     <section class=\"card\"><h2>Khi nào dùng?", "${lesson(s.lesson)}${workedFromFocus(id)}</div>\n     <section class=\"card\"><h2>Khi nào dùng?"),
        ('<p>Chọn theo dấu hiệu trong đề.', '<p><a href="#huong-dan/1/1">9 nhóm bài theo đề cương · Hướng dẫn từng bước</a></p><p>Chọn theo dấu hiệu trong đề.'),
    ]:
        src = replace(src, old, new)
    return src
