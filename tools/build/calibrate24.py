"""Content-based provisional demand, independent of the exam pool."""
from pathlib import Path
import json
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[2]
REPORT = ROOT / 'reports/v24'
CONTENT = ROOT / 'content/bank'
DIRECT = 'Áp dụng trực tiếp định nghĩa hoặc công thức'
COMBINE = 'Phối hợp dữ kiện, đối chiếu điều kiện hoặc chuẩn hóa'
REVERSE = 'Giải ngược, xét biên hoặc tối ưu dưới ràng buộc'


def estimate(q):
    text = unicodedata.normalize('NFC', q['q']).lower()
    numeric = not q['o']
    if re.search(r'nhỏ nhất (?:để|sao|có thể)|lớn nhất (?:để|sao|có thể)|tối đa bao nhiêu|tối thiểu (?:mấy|bao nhiêu)|nguyên (?:lớn|nhỏ) nhất|tìm (?:x|y|w|ε)\b|đảo chiều bất đẳng thức', text):
        return 3
    if numeric and re.search(r'cần thêm|ít nhất bao nhiêu|ban đầu có|giá trị gốc|tìm (?:độ lệch|cỡ mẫu|cổng quên|likelihood|q3|df)|chiều rộng ảnh nguyên|cần thay',text):
        return 3
    if q.get('image') or q.get('phase')==36 or (not numeric and len(q['a'])>1):
        return 2
    if re.search(r'hậu nghiệm|tiên nghiệm|landmark|chuẩn hóa|có trọng số|có điều kiện|trước và sau|thay đổi|sau khi|phá hòa|ngưỡng|tỷ lệ nền|đồng thời|kết hợp|nếu .*thì|suy ra|luôn đúng|trong mọi',text):
        return 2
    if numeric and (len(q['steps'])>=3 or re.search(r'ndcg|auc|f1|gini|entropy|silhouette|laplace|gain|spearman',text)):
        return 2
    return 1


def family(q):
    text = q['q'].lower()+' '+q.get('formula','').lower()
    for key in ('ndcg','dcg','recall@','precision@','idf','bigram','laplace','bayes','hậu nghiệm',
                'entropy','gini','gain','auc','recall','precision','f1','silhouette','average-link',
                'complete-link','single-link','minpts','dbscan','k-means','lof','jaccard','cosine',
                'euclid','manhattan','pearson','spearman','iqr','trung vị','phương sai','z-score',
                'min–max','lift','confidence','apriori','fp-tree','pca','relu','sigmoid','batch'):
        if key in text:
            return key
    return q.get('skill') or q['g']


def adjudicate(q, first, second):
    # A direct lookup with a supplied formula can stay at 1. Otherwise
    # combine independent evidence for tasks with multiple conditions.
    if second == 1 and first == 2 and q['o'] and len(q['a']) > 1:
        return 2
    return second


def metadata(bank):
    independent = json.loads((REPORT/'ratings.json').read_text(encoding='utf8'))
    approved = json.loads((CONTENT/'advanced24.json').read_text(encoding='utf8'))
    result = []
    for q, second in zip(bank, independent, strict=True):
        first = estimate(q)
        if second not in (1,2,3):
            raise ValueError(q['id'])
        # The content review distinguishes simple inversion from constrained
        # optimization. Preserve reviewed extremes, unless a simple inverse
        # was rated as optimization despite no additional constraints.
        level = first if first == second else adjudicate(q,first,second)
        if q['id']+1 in (625,1164):
            level = 2  # One equation without competing feasible solutions.
        # Rerate changed targets after the P37 review.
        if q['id']+1 in (1011,1127,1159,1165,1174,1194,1210,1211,1230):
            level = 2
        if q['id']+1 == 1162:
            level = 3  # Both points must be cores after a deletion.
        result.append([level, family(q), q['id'] in approved])
    return result


def integrate(src, bank):
    meta = metadata(bank)
    conflicts = json.loads((REPORT/'duplicates24.json').read_text(encoding='utf8'))['conflicts']
    script = (CONTENT/'draw24.js').read_text(encoding='utf8')
    script = script.replace('/*META*/', json.dumps(meta, ensure_ascii=False, separators=(',',':')))
    script = script.replace('/*EXCLUDE*/',json.dumps(conflicts))
    start = src.index('const advancedTopics=')
    end = src.index('function draw(hard=false)',start)
    src = src[:start]+script+'\n'+src[end:].replace('function draw(hard=false)', 'function candidate24(hard,attempt)',1)
    for old,new in [
        ('const a=drawOnce(bankTopics)', 'const a=drawOnce(bankTopics,attempt)'),
        ('function drawOnce(bankTopics){','function drawOnce(bankTopics,attempt){'),
        ('const cost=q=>1000*Number(recent.has(q.id))+(use[q.id]||0)',"""const previous=new Set([...recent].map(i=>Q[i]?.family))
 const jitter=new Map()
 function cost(q){
  if(!jitter.has(q.id))jitter.set(q.id,attempt?Math.random()*Math.min(attempt,6):0)
  return 10000*Number(recent.has(q.id))+(use[q.id]||0)+0.2*Number(previous.has(q.family))+jitter.get(q.id)
 }"""),
        ('if(!db.rotation)db.rotation=shuffle(topics)', 'if(!Array.isArray(db.rotation)||db.rotation.length!==16||!topics.every(t=>db.rotation.includes(t)))db.rotation=shuffle(topics)'),
        ('q.id>=600&&q.id<1000','q.advanced24'),
        ('it.id>=600&&it.id<1000','Q[it.id].advanced24'),
        ("!lock?btn('Kiểm tra','check()'", "!lock&&!s.exam?btn('Kiểm tra','check()'"),
        ("lock?solution(x):'<p", "lock?solution(x):s.exam?'<p class=muted>Lời giải mở sau khi nộp đề để tránh gợi ý giữa các câu.</p>':'<p"),
        (' flush18();grade(x);record18(x);', ' if(s.exam)return\n flush18();grade(x);record18(x);'),
        ("const version18=q=>q.contentVersion?'v16':'v14'", "const version18=q=>q.phase||q.o.length>=5?'v24':q.contentVersion?'v16':'v14'"),
        ('const release20=23;', 'const release20=24;'),
        ('function exam(hard=false){start(draw(hard),true,true)}',"""function exam(hard=false){
 let questions
 try{questions=draw(hard)}catch(e){alert(e.message);return}
 start(questions,true,true)
}"""),
        ('<select id="status"','''<select aria-label="Độ khó dự kiến" onchange="filter.level=Number(this.value)+1;listing()">${options(['Mọi mức dự kiến','1 · Cơ bản','2 · Vận dụng','3 · Suy luận'],(filter.level||0)-1)}</select><select id="status"'''),
        ('pool=Q.filter(q=>', 'pool=Q.filter(q=>(!filter.level||q.level===filter.level)&&'),
        ("types[type(q)]+' · '+lessonTitle", "types[type(q)]+' · '+level24(q)+' · '+lessonTitle"),
        ('#${q.id+1}${q.advanced24?', '#${q.id+1} · ${level24(q)}${q.advanced24?'),
        ('Ngân hàng có cả biến thể', 'Độ khó dự kiến dựa trên thao tác giải, chưa được đo trên người học. Bộ nâng cao giữ danh sách 400 câu chuyên sâu đã chọn. Ngân hàng có cả biến thể'),
    ]:
        if old not in src:
            raise ValueError(old)
        src = src.replace(old,new)
    return src
