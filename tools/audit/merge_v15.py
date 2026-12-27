"""Join P00-P04 evidence by original ID, not by file position."""
import csv,json,hashlib
from pathlib import Path
out=Path(__file__).resolve().parents[2]/'audits/v15'
read=lambda p:(out/p).read_text(encoding='utf8')
bank=read('base/bank.json')
sha=hashlib.sha256(bank.encode()).hexdigest()
assert sha=='057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6'
Q=json.loads(bank)['Q']
T=json.loads(bank)['T']
records={}
for f in [*sorted((out/'theory').glob('batch-*.jsonl')),out/'numeric/cases.jsonl']:
    for line in f.read_text(encoding='utf-8-sig').splitlines():
        r=json.loads(line)
        i=r['id']
        assert i not in records and r['stored_answer']==Q[i]['a'] and r['sources']==Q[i]['ref']
        records[i]=r
assert sorted(records)==list(range(1000))
coverage={}
for row in csv.DictReader((out/'coverage/SLIDE_COVERAGE.csv').open(encoding='utf-8-sig')):
    if row['kind']=='Q':
        coverage.setdefault(int(row['item']),[]).append(row['source_code'])
pairs={int(r['replace_id']):int(r['id_a']) for r in csv.DictReader(read('style/pairs.csv').splitlines()) if r['replace_id']}
assert pairs=={466:464,720:576,918:904}
actions={
287:('Gợi đáp án bằng từ tuyệt đối','Thay một từ ngoài từ điển','Đếm lại từng tọa độ và tổng tần suất'),
557:('Chỉ một đáp án cho ánh xạ','Dùng bốn hoán vị','Duyệt mọi vị trí sau khi đổi nhãn'),
466:('Lặp đếm thành viên','Tìm bán kính nối cụm','Kiểm tra ngưỡng và giá trị ngay dưới ngưỡng'),
720:('Lặp tính số giỏ chung','Tối đa hóa lift','Duyệt mọi giao khả thi'),
918:('Lặp lấy hai cực đại','Tìm điểm đổi chiều','Thử hai phía và ngay tại ngưỡng')}
rows=[]
for q in Q:
    i=q['id']
    r=records[i]
    assert set(coverage[i])=={f'P{v+1:02}' for v in q['docs']}
    a=r['independent_answer']
    assert (a==q['a'] if q['o'] else abs(a-q['a'])<=.000500000001)
    findings=[]
    if i in actions:
        reason,fix,test=actions[i]
        findings.append(dict(id=f'P03-S2-{i}',severity='S2',owner='P08-D',reason=reason,compare_id=pairs.get(i),
                             fix=fix,test=test,evidence='style/'+('SEMANTIC_DUPLICATES.md' if i in pairs else 'EXAM_STYLE_AUDIT.md'),confidence='medium'))
    rows.append(dict(id=i,display_id=i+1,bank_version='v14',bank_sha256=sha,topic=T[q['t']],
        kind=r['kind'],status='issue' if findings else 'needs_source',sources=q['ref'],source_status='needs_source',
        prior_status=r['status'],independent_answer=a,stored_answer=q['a'],reviewer=r['reviewer'],findings=findings))
(out/'QUESTION_ISSUES.json').write_bytes((json.dumps(rows,ensure_ascii=False,indent=2)+'\n').encode())
print('PASS',len(rows),'records,',sum(bool(r['findings']) for r in rows),'S2')
