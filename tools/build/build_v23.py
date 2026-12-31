"""Add P26–P29 to the offline build."""
import argparse
from pathlib import Path
import build_v22 as prior
import worked, bank, v25, final26
from package_v16 import PAGES as RELEASE_PAGES, LEGACY_PAGES

base = prior.base
MOTION_ASSETS = tuple(f'{name}{ext}' for name in ('apriori','knn','kmeans','self') for ext in ('.gif','.png'))


def read(path):
    return (base.ROOT/'content'/path).read_text(encoding='utf8').strip()


def integrate(src):
    for ext in ('css','js'):
        src = base.replace(src,read('oral/oral.'+ext),'')
    start = src.index('  if(/^#van-dap')
    end = src.index('  if(/^#dm',start)
    src = src[:start]+"  if(['#loi-sai','#ky-nang','#cap-toc'].includes(h))return redraw23(true)\n"+src[end:]
    src = '\n'.join(line for line in src.split('\n') if not line.startswith((' if(p===5&&oralReturn20',' if(p!==5&&p!==12)oralReturn20')))
    js = '\n;\n'.join(read('review/'+n+'.js') for n in ('step','targets','numeric','diagnose','sprint','review'))
    marker = '\nroute20()\n</script>'
    for old,new in [
        ('function target17(q){','function target17(q){\n if(q===Q[q.id]&&targets23.has(q.id))return targets23.get(q.id)'),
        ("valid?'Chưa đúng. '+hint:", "valid?'Chưa đúng. '+stepAdvice23(id,mode,row.steps,index,input.value):"),
        ("'Đã sửa hoặc dùng gợi ý'", "state[i].hinted?'Đã dùng gợi ý':'Đã tự sửa sau phản hồi'"),
        ('if(valid){a.failed=true;save()}', 'if(valid){a.failed=true;a.firstWrong??=input.value;save()}'),
        ('<p>${esc(why)}</p></details>', """<p>${esc(why)}</p>${state[i].firstWrong?'<p>Lần đầu nhập '+esc(state[i].firstWrong)+' · '+esc(stepAdvice23(id,mode,row.steps,i,state[i].firstWrong))+'</p>':''}</details>"""),
        ('Bản 22','Bản 23'),('INT3209 · V22','INT3209 · V23'),('const release20=22','const release20=23'),
        ("let routing20=false, oralReturn20=''","let routing20=false"),
        ('Đề cố định và vấn đáp lưu riêng trên thiết bị.','Tiến độ lưu trên thiết bị.'),
        ('<a class="lesson" href="#van-dap/1">Luyện vấn đáp</a>','<a class="lesson" href="#cap-toc">Ôn cấp tốc</a>'),
        ('<section class="card"><h2>Vấn đáp</h2><p>24 chuỗi câu hỏi, gợi ý và thang tự chấm riêng.</p><a href="#van-dap/1">Luyện vấn đáp</a></section>',
         '<section class="card"><h2>Sau khi thi</h2><a href="#loi-sai">Phân tích lỗi sai</a> · <a href="#cap-toc">Ôn cấp tốc</a></section>'),
        ("""[12,'Vấn đáp',"location.hash='#van-dap/1'"]""","""[16,'Ôn cấp tốc',"location.hash='#cap-toc'"],[17,'Kỹ năng',"location.hash='#ky-nang'"]"""),
        ("[8,'Ôn cá nhân','stats18()']", """[8,'Ôn cá nhân','stats18()'],[15,'Sổ lỗi sai',"location.hash='#loi-sai'"]"""),
        ('<h2>Ôn cá nhân</h2>', '<h2>Ôn cá nhân</h2><div class="review23"><a href="#loi-sai">Phân tích lỗi sai</a> · <a href="#ky-nang">Kỹ năng</a> · <a href="#cap-toc">Ôn cấp tốc</a></div>'),
        ("false,x.ms18).uid","false,x.ms18).uid\n notes23.capture(x)"),
        ("+badge+mine+notes+", """+badge+mine+(x.ok?'':feedback23(q,x.ans,'q'+x.id))+notes+"""),
        ('<div class="grid"><div class="card"><h2>Kết quả theo bài học', '${summary23(a.map(x=>({q:Q[x.id],ans:x.ans})))}<div class="grid"><div class="card"><h2>Kết quả theo bài học'),
        ('    persist()\n    render()\n    $(focusId)',"""    persist()
    if(name==='submit'&&!unsaved)notes23.fixed(state,paper)
    render()
    $(focusId)"""),
        ('${reason}<p class="muted">Nguồn',"""${correct(i)?'':feedback23(q,a,paper.code+'-'+i,paper===sets[0])}${reason}<p class="muted">Nguồn"""),
        ('Điểm ${score()}/70</h2>', 'Điểm ${score()}/70</h2>${summary23(questions.map((q,j)=>({q,ans:state.answers[j]})),paper===sets[0])}'),
        ('</style>',read('review/review.css')+'\n</style>'),
        (marker,'\n;\n'+js+marker),
    ]:
        src = base.replace(src,old,new)
    if any(t in src.lower() for t in ('oral19','oralreturn20','vấn đáp','van-dap')):
        raise ValueError('Legacy module reference')
    return src


def build():
    site = prior.build()
    src = integrate((site/'index.html').read_text(encoding='utf8'))
    src = worked.integrate(src, base.extract(site/'index.html'), base.replace)
    out = base.ROOT/'dist-v23'
    if out.resolve()!=out or out.is_symlink():
        raise ValueError('Unsafe output path')
    out.mkdir(exist_ok=True)
    for name in set(LEGACY_PAGES) - set(RELEASE_PAGES):
        stale = out/name
        if stale.exists() and not stale.is_symlink():
            stale.unlink()
    if any(p.is_symlink() or p.name not in (*RELEASE_PAGES, 'assets') for p in out.iterdir()):
        raise ValueError('Unexpected output file')
    for name in RELEASE_PAGES:
        page = src if name == 'index.html' else (site/name).read_text(encoding='utf8')
        page = bank.integrate(page, name)
        if name == 'index.html':
            page = v25.integrate(page, bank.update)
            page = final26.integrate(page, base.replace)
        (out/name).write_bytes(page.encode())
    assets_dir = out/'assets'
    if assets_dir.is_symlink():
        raise ValueError('Unsafe assets path')
    assets_dir.mkdir(exist_ok=True)
    if any(p.is_symlink() or p.name != 'motion' for p in assets_dir.iterdir()):
        raise ValueError('Unexpected file in assets')
    motion_out = assets_dir/'motion'
    if motion_out.is_symlink():
        raise ValueError('Unsafe motion assets path')
    motion_out.mkdir(exist_ok=True)
    if any(p.is_symlink() or p.name not in MOTION_ASSETS for p in motion_out.iterdir()):
        raise ValueError('Unexpected file in assets/motion')
    motion_src = base.ROOT/'content/motion'
    for name in MOTION_ASSETS:
        (motion_out/name).write_bytes((motion_src/name).read_bytes())
    if len(base.extract(out/'index.html')['Q']) != 1350:
        raise ValueError('Unexpected bank size')
    return out


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--zip',type=Path)
    args=cli.parse_args()
    site=build()
    if args.zip:
        base.package(site,args.zip)
    print(site)
