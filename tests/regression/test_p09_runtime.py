"""P08/P09 checks independent of browser seed."""
import sys,json,unicodedata,re,math,collections
from pathlib import Path
sys.dont_write_bytecode=True
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools/audit'))
from extract import extract,kind
from validate import validate

def vectors(Q):
    tokens=[re.findall(r'\w+|[<>≤≥≠=]',re.sub(r'\d+(?:[.,]\d+)?',' NUM ',unicodedata.normalize('NFC',q['q']).casefold())) for q in Q]
    df=collections.Counter(k for t in tokens for k in set(t))
    for t in tokens:
        v={k:n*(math.log(1001/(df[k]+1))+1) for k,n in collections.Counter(t).items()}
        norm=math.sqrt(sum(x*x for x in v.values()))
        yield {k:x/norm for k,x in v.items()}

def test_bank(version="v16"):
    old=extract()['Q']
    data=extract(root/('dist-'+version)/'index.html')
    Q=data['Q']
    validate(data,json.loads((root/'audits/v15/base/batches.json').read_bytes()))
    ids=[i for i in range(1000) if Q[i]!=old[i]]
    assert ids==[287,466,557,720,918]
    for x,y in zip(old,Q):
        assert kind(x)==kind(y) and all(x[k]==y[k] for k in ['t','g','b','lesson','docs','ref','image'])
        assert len(set(y['o']))==len(y['o'])
    assert len({re.sub(r'\W','',unicodedata.normalize('NFKC',x['q']).casefold()) for x in Q})==1000
    xs=Q[466]['b'][0][1:]
    def core(e):
        return [a for a in xs if sum(abs(b-a)<=e for b in xs)>=4]
    assert core(2)==[3,12,13] and core(3)==xs[1:]
    assert max(b-a for a,b in zip(xs,xs[1:]))==Q[466]['a']==3
    assert max(x*120/(48*60) for x in range(49) if 48+60-x<=120)==Q[720]['a']
    assert min(x for x in range(1,20) if max(x,Q[918]['b'][1][1])>max(2,5))==Q[918]['a']
    assert [j for j,v in enumerate(Q[557]['o']) if [int(v.split(', ')[i-1][-1]) for i in [1,1,2,2,3]]==[3,3,1,1,2]]==Q[557]['a']
    vec=lambda text:[text.lower().split().count(t) for t in ['mèo','đuổi','chó']]
    facts=[vec('chó đuổi mèo')==vec('mèo đuổi chó'),sum(vec('mèo đuổi mèo'))==3,
           sum(bool(n) for n in vec('mèo đuổi cá'))==3,vec('mèo chó')[1]==0]
    assert [j for j,f in enumerate(facts) if f]==Q[287]['a']
    out=['# P08 · Phân bố và kiểm tra trùng','',
         'Đếm theo độ dài UTF-16. Chỉ tính nếu phương án đúng dài nhất vượt mọi phương án sai.','',
         '| Bản | Một | Nhiều | Tổng |','|---|---|---|---|']
    for label,bank in [('V14',old),('V16',Q)]:
        counts=[]
        for k in ('single','multi'):
            group=[x for x in bank if kind(x)==k]
            def longest(x,ok):
                return max(len(o.encode('utf-16-le')) for j,o in enumerate(x['o']) if (j in x['a'])==ok)
            counts.append(sum(longest(x,True)>longest(x,False) for x in group))
        out.append(f'| {label} | {counts[0]}/560 | {counts[1]}/160 | {sum(counts)}/720 ({sum(counts)/7.2:.2f}%) |')
    out+=['','1.000 ID giữ nguyên dạng, nhóm, bảng, nguồn và phần thường/nâng cao. 400 câu nâng cao có 2 thay đổi (720, 918). Trong 90 vị trí V10 chỉ ID 557 đổi. Không có lời dẫn trùng sau chuẩn hóa.','',
          'TF-IDF theo P03, so từng lời dẫn mới với 999 câu khác. Điểm chỉ dùng để sàng lọc.','',
          '| ID | ID gần nhất | Cosine | Số cặp ≥ 0,90 |','|---|---|---|---|']
    v=list(vectors(Q))
    for i in ids:
        scores=[(sum(x*w.get(k,0) for k,x in v[i].items()),j) for j,w in enumerate(v) if j!=i]
        score,j=max(scores)
        out.append(f'| {i} | {j} | {score:.4f} | {sum(s>=.9 for s,_ in scores)} |')
    (root/'reports'/version/'DISTRIBUTION.md').write_bytes(('\n'.join(out)+'\n').encode())
    print('PASS bank, patches, 4995 comparisons')

if __name__=='__main__':
    test_bank(sys.argv[1] if len(sys.argv)>1 else "v16")
