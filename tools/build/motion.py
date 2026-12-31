"""Compile page-indexed examples. Media is drawn only when a lesson is opened."""
import json
import re

SOURCES = {
    'L': ('4. Luật kết hợp', 93), 'P': ('08. Association Pattern Mining', 93),
    'C': ('7. Phân lớp', 93), 'F': ('04. Data Classification', 159),
    'R': ('6. Phân lớp – Đọc thêm', 49),
    'K': ('5. Phân cụm', 84), 'G': ('07. Data Clustering', 135),
    'D': ('06. Distance and Similarity', 33),
    'N': ('7. Deep learning', 95),
}
GROUPS = {'rules':'Luật kết hợp', 'classify':'Phân lớp', 'cluster':'Phân cụm', 'semi':'Bán giám sát'}


def compile_lessons(folder, theory):
    ids = {'apriori','knn','kmeans','self'}
    items = []
    for name,group in GROUPS.items():
        lesson = None
        for line in (folder/(name+'.txt')).read_text('utf8').splitlines():
            if not line:
                continue
            if line.startswith('@'):
                lesson = line[1:]
                if lesson.replace('/','.') not in theory:
                    raise ValueError(lesson)
                continue
            key,title,ref,*rows,tip = line.split('|')
            source,limit = SOURCES[ref[0]]
            pages = [int(x) for x in re.split('[,–]',ref[1:])]
            steps = [row.split(':',1) for row in rows]
            if (not lesson or key in ids or not re.fullmatch('[a-z0-9-]+',key)
                    or not 1<=min(pages)<=max(pages)<=limit or not title or not tip
                    or len(steps)!=4 or any(len(s)!=2 or not all(s) for s in steps)
                    or any(ch in line for ch in '<`')):
                raise ValueError(line)
            items.append(dict(id=key, title=title, group=group, source=f'{source} · tr. {ref[1:]}',
                              lesson=lesson, steps=steps, trap=tip))
            ids.add(key)
    return json.dumps(items,ensure_ascii=False,separators=(',',':'))
