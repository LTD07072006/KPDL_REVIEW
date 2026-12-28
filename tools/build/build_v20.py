"""Generate the V19 feature milestone and the V20 release candidate from the V18 pipeline."""
import argparse
import tempfile
from pathlib import Path
import build_v18 as v18

base = v18.base
read = v18.prior.read


def integrate(src, version):
    end = '\nopenManualLink()\n</script>'
    scripts = ['fixed/sets', 'fixed/fixed', 'oral/oral', 'access/navigation']
    js = f'const release20={version};\n' + '\n;\n'.join(read(path+'.js') for path in scripts)
    css = '\n'.join(read(path+'.css') for path in ['fixed/fixed', 'oral/oral', 'access/access'])
    screen = next(line for line in src.splitlines() if line.startswith('function screen('))
    new_screen = """function screen(p,html,top=true){
 track18(p===10?{}:null)
 page=p
 app.innerHTML=html
 after20(p,top)
 if(p<11)save()
 else $('foot').textContent='INT3209 · V'+release20+' · Đề cố định và vấn đáp lưu riêng trên thiết bị.'
}"""
    for old, new in [
        ('Bản 18',f'Bản {version}'),
        ('INT3209 · V18',f'INT3209 · V{version}'),
        (screen,new_screen),
        ("window.addEventListener('hashchange',openManualLink)", "window.addEventListener('hashchange',route20)"),
        ('<nav id="nav">','<nav aria-label="Điều hướng chính" id="nav">'),
        ('<main id="app">','<main id="app" tabindex="-1">'),
        ('<a class="lesson" href="./dm01.html">Đề cố định DM01</a>',
         '<a class="lesson" href="#phong-thi">Bộ đề DM01–DM10</a><a class="lesson" href="./dm01.html">DM01 gốc</a><a class="lesson" href="#van-dap/1">Luyện vấn đáp</a>'),
        ('</style>',css+'\n</style>'),

    ]:
        src = base.replace(src,old,new)
    if version == 20:
        for old, new in [
            ('<header><div class="row spread"><div class="brand row">',
             """<button class="skip20" onclick="$('app').focus()">Đến nội dung</button><header><div class="row spread"><div class="brand row">"""),
            (' play(false)}\nfunction answerBox',""" play(false)
 app.querySelectorAll('.opt')[x.order.indexOf(i)]?.focus({preventScroll:true})
}
function answerBox"""),
            (" $('thTask').innerHTML=thQuiz()\n}", """ $('thTask').innerHTML=thQuiz()
 $('thTask').querySelectorAll('.thChoice button')[thOrder.indexOf(j)]?.focus({preventScroll:true})
}"""),
            ('<div class="scroll"><table>'+chr(39)+'+q.b.map',
             """<div class="scroll" tabindex="0"><table><caption>Dữ kiện câu #'+(q.id+1)+'</caption>'+q.b.map"""),
            ("""<div class="scroll"><table class="'+cls+'">""",
             """<div class="scroll" tabindex="0"><table class="'+cls+'"><caption>Bảng dữ kiện</caption>"""),
            ('<div class="s17table" tabindex="0"><table><thead>', '<div class="s17table" tabindex="0"><table><caption>Dữ liệu mô phỏng</caption><thead>'),
            ('<dialog id="modal">','<dialog id="modal" aria-labelledby="dialogTitle20">'),
            ("m.innerHTML='<h2>'+title", """m.innerHTML='<h2 id="dialogTitle20">'+title"""),
        ]:
            src = base.replace(src,old,new)
        for dest in ["manualKey(g,i)", "'#ly-thuyet/'+g+'/'+n+(mode==='read'?'':'/'+mode)",
                     "'#doc-hinh/'+(i+1)", "'#mo-phong'"]:
            src = base.replace(src, "history.replaceState(null,'',"+dest+")", "address20("+dest+")")
    return base.replace(src,end,'\n;\n'+js+'\nroute20()\n</script>')


def build():
    with tempfile.TemporaryDirectory() as tmp:
        index = Path(tmp)/'index.html'
        base.build(index.parent)
        data = base.extract(index)
        previous = v18.integrate(v18.prior.integrate(index.read_text(encoding='utf8'),data))
        if previous != (base.ROOT/'dist-v18/index.html').read_text(encoding='utf8'):
            raise ValueError('Unexpected V18 source drift')
        for version in (19,20):
            out = base.ROOT/f'dist-v{version}'
            if out.is_symlink() or out.resolve()!=out:
                raise ValueError('Unsafe destination')
            out.mkdir(exist_ok=True)
            if any(p.name not in base.PAGES or p.is_symlink() for p in out.iterdir()):
                raise ValueError('Unexpected file in output')
            index.write_bytes(integrate(previous,version).encode())
            if base.extract(index)!=data:
                raise ValueError('Bank changed')
            for page in base.PAGES:
                payload=(index.parent/page).read_text(encoding='utf8').encode()
                if version==20 and page!='index.html':
                    # file:/// URLs do not resolve a directory to its index.
                    payload=payload.replace(b'href="./"',b'href="./index.html"').replace(
                        b"location.href='./'",b"location.href='./index.html'")
                (out/page).write_bytes(payload)
    return out


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--zip',type=Path)
    args=cli.parse_args()
    site=build()
    if args.zip:
        base.package(site,args.zip)
