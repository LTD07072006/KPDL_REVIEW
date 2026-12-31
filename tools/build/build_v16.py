"""Apply checked patches to an isolated HTML distribution."""
import argparse, hashlib, json, sys
from pathlib import Path
sys.dont_write_bytecode=True
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'tools/audit'))
from extract import extract,encode
from package_v16 import LEGACY_PAGES as PAGES,package
PATCH=ROOT/'patches/v16'

def replace(src,old,new):
    if src.count(old)!=1:
        raise ValueError('Unexpected template '+old[:50])
    return src.replace(old,new)

def build(out,noop=False):
    out=Path(out).resolve()
    if out==ROOT or (ROOT in out.parents and out!=ROOT/'dist-v16'):
        raise ValueError('Use dist-v16 or an external directory')
    out.mkdir(parents=True,exist_ok=True)
    if any(p.name not in PAGES or p.is_symlink() for p in out.iterdir()):
        raise ValueError('Use dedicated output')
    m=json.loads((PATCH/'manifest.json').read_bytes())
    data=extract()
    fingerprint=hashlib.sha256(encode(data)).hexdigest()
    if fingerprint!=m['base_bank_sha256']:
        raise ValueError('Unexpected V14 data')
    src=(ROOT/'index.html').read_text(encoding='utf8')
    revisions={}
    for name in ([] if noop else m['changes']):
        c=json.loads((PATCH/name).read_bytes())
        i=c['id']
        old,new=c['before'],c['after']
        q=data['Q'][i]
        if (c['base_bank_sha256']!=fingerprint or i in revisions or q['id']!=i
                or set(old)!=set(new) or not old or not c['reason']
                or not set(old)<=set('q o why idea a formula steps e'.split())
                or any(q[k]!=v for k,v in old.items())):
            raise ValueError(f'Stale or invalid patch {i}')
        q.update(new)
        revisions[i]=c['version']
        q['contentVersion']=c['version']
    if revisions:
        marker='const [Q,T,S,files]='
        pos=src.index(marker)+len(marker)
        _,end=json.JSONDecoder().raw_decode(src,pos)
        block=json.dumps([data[k] for k in ('Q','T','S','files')],ensure_ascii=False,
                         separators=(',',':'),allow_nan=False).replace('</','<\\/')
        src=src[:pos]+block+src[end:]
        src=replace(src,"key='int3209.quiz.dm07'","key='int3209.quiz.v16'")
        src=replace(src,'const data=localStorage.getItem(key),',
                    "const data=localStorage.getItem(key) || localStorage.getItem('int3209.quiz.dm07'),")
        migrate=Path(__file__).with_name('migrate.js').read_text(encoding='utf8')
        src=replace(src,'\ns=db.session\n','\n'+migrate.replace('__REVISIONS__',json.dumps(revisions))+'\ns=db.session\n')
        tag='<span class="tag">#'+'$'+'{q.id+1}'
        src=replace(src,tag,tag.replace('#',"$"+"{x.redo?'Đề đã đổi · Làm lại · ':''}#"))
        src=replace(src,'db.log[x.id]=x.ok','delete x.redo;db.log[x.id]=x.ok')
        date="new Date(h.end).toLocaleString('vi-VN')"
        src=replace(src,date,date+"+(h.previousContent?' · Điểm bản cũ. Làm lại với đề mới.':'')")
        src=replace(src,'INT3209 · DM01 · 1.000 câu','INT3209 · V16 · 1.000 câu')
    for page in PAGES:
        payload=src.encode() if page=='index.html' and revisions else (ROOT/page).read_bytes()
        (out/page).write_bytes(payload)
    if extract(out/'index.html')!=data:
        raise ValueError('Data round trip')
    return revisions

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--out',type=Path,default=ROOT/'dist-v16')
    cli.add_argument('--noop',action='store_true')
    cli.add_argument('--zip',type=Path)
    args=cli.parse_args()
    print(build(args.out,args.noop))
    if args.zip:
        package(args.out,args.zip)
