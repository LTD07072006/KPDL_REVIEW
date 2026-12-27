"""P04. Run from repository root, using only Python's standard library."""
import csv
import hashlib
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

out = Path(__file__).resolve().parent
base = out.parent / 'base'
root = out.parents[2]
payload = (base/'bank.json').read_bytes().replace(b'\r\n',b'\n')
assert hashlib.sha256(payload).hexdigest() == '057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6'
d = json.loads(payload)
q = d['Q']
context = (root/'docs/INT3209-KPDL-Context-V14.md').read_text(encoding='utf8')
catalog = [s.split('|')[2:7] for s in context.splitlines() if re.match(r'^\| P\d\d \|',s)]
assert len(catalog) == len(d['files']) == 24
limits = [int(c[1]) for c in catalog]
rows = []
def add(i, pages, kind, key, concept, formula, table, image, text):
    spans = [int(x) for x in re.findall(r'\d+', str(pages))]
    assert spans and 1 <= min(spans) <= max(spans) <= limits[i], (i,pages,key)
    rows.append([f'P{i+1:02}', d['files'][i]+'.pdf', pages, kind, key, concept,
                 str(formula).replace('\n',' '), int(bool(table)), image,
                 int('mã giả' in text.lower()), 'có dẫn', 'chưa xem', 'needs_source'])

for x in q:
    if x['b']:
        assert len(set(map(len,x['b'])))==1
    if x['image']:
        assert ET.fromstring(x['image']).get('aria-label')
    sources = set()
    for r in x['ref']:
        name,pages = r.split('.pdf · tr. ')
        i=d['files'].index(name)
        sources.add(i)
        add(i,pages,'Q',x['id'],d['T'][x['t']],x.get('formula',''),x['b'],int(bool(x['image'])),x['q'])
    assert sources == set(x['docs'])
guide=['# P04 · Kiểm tra học liệu','',
       'Mã M và L dùng chỉ số nhóm.mục từ 1, trùng với vị trí trong trang. Mã Q trong CSV từ 0. Kiểm tra cấu trúc, đường dẫn và giới hạn trang theo bảng mục 4 của context. Chưa so nội dung với PDF hoặc chấm lại bài.','',
       '## Chín dạng bài tập','',
       '| Dạng | Ví dụ | Số câu hiển thị được liên kết |','|---|---|---|']
links=[]
for g,(name,sub,nums) in enumerate(d['manualTopics'],1):
    assert all(1<=i<=len(q) and q[i-1]['id']==i-1 for i in nums)
    links+=nums
    guide.append(f"| {name} | {len(d['manualData'][str(g)])} | {', '.join(map(str,nums))} |")
assert len(links)==81 and len(set(links))==78
guide+=['','81 lượt dẫn đến 78 câu. Số câu xuất hiện ở nhiều dạng gồm '+', '.join(str(i) for i in sorted(set(links)) if links.count(i)>1)+'. Liên kết lặp giữa các dạng được giữ nguyên.']
for block,kind,label in [('manualData','M','50 ví dụ'),('thBook','L','65 mục tự kiểm tra')]:
    guide+=['','## '+label,'','| Mã | Tên | Tệp và trang được dẫn | Kiểm tra cấu trúc |','|---|---|---|---|']
    for g,units in sorted(d[block].items(),key=lambda a:int(a[0])):
        for j,x in enumerate(units,1):
            key=f'{g}.{j}'
            assert x['refs']
            figs=d['thFigs'].get(key,[]) if kind=='L' else []
            if kind=='M':
                assert all(x[f] for f in ['formula','given','steps','result'])
                detail=f"{len(x['steps'])} bước, có công thức và kết quả"
            else:
                assert x['ask'] and len(x['options'])==len(x['why'])==4
                assert x['key'] and all(0<=a<4 for a in x['key'])
                detail=f"{len(x['key'])} lựa chọn đúng theo khóa, {len(figs)} trạng thái hình"
            refs=', '.join(f'P{i+1:02} tr. {p}' for i,p in x['refs'])
            guide.append(f"| {kind}{key} | {x['title']} | {refs} | {detail} |")
            for i,p in x['refs']:
                add(i,p,kind,key,x['title'],' '.join(x.get('formula',[])),x.get('table'),len(figs),str(x))
for i,c in enumerate(catalog):
    assert c[0].strip(' \x60')==d['files'][i]+'.pdf'
    counts=[len(set(r[4] for r in rows if r[0]==f'P{i+1:02}' and r[3]==k)) for k in 'QML']
    assert counts==list(map(int,c[2:])), (i,counts,c)
with (out/'SLIDE_COVERAGE.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow('source_code filename page_span kind item topic formula table svg_count pseudocode_keyword cited pdf_read status'.split())
    w.writerows(rows)
guide+=['','## Giới hạn và việc cần làm','',
        'Các tổng theo 24 tệp trùng bảng trong context. Một hàng CSV ứng với một lần dẫn, kể cả khi một câu dẫn nhiều khoảng trang cùng tệp. Cột formula trống nếu không có trường công thức riêng. Cờ mã giả chỉ xét cụm từ “mã giả”. Không suy ra slide có hoặc thiếu nội dung từ các trường này.',
        'Khi có DOCX, đối chiếu từng dạng với đề cương. Khi có PDF, xem trang được dẫn, kiểm tra điều kiện công thức và ký hiệu, ghi phạm vi đọc riêng. Ưu tiên các mục liên quan phát hiện S0/S1 từ P01 và P02.']
(out/'GUIDE_AUDIT.md').write_bytes(('\n'.join(guide)+'\n').encode())
figures=[]
for key,states in sorted(d['thFigs'].items(),key=lambda a:tuple(map(int,a[0].split('.')))):
    g,j=key.split('.')
    unit=d['thBook'][g][int(j)-1]
    for index,(title,caption,svg) in enumerate(states,1):
        tree=ET.fromstring(svg)
        assert tree.tag.endswith('svg') and tree.get('viewBox') and caption
        figures.append([key,index,unit['title'],title,caption,tree.get('viewBox'),tree.get('aria-label','')])
with (out/'states.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['unit','state','concept','label','caption','viewBox','aria-label'])
    w.writerows(figures)
print('Coverage',len(rows),[sum(r[3]==k for r in rows) for k in 'QML'],len(figures),'states')
