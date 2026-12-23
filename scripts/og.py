"""미리 보기 그림(1200x630) 만들기: 페이지마다 하나. python scripts/og.py  (서버가 dist를 4173 포트로 보여 주고 있어야 한다)"""
import json, sys, pathlib, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
root = pathlib.Path(__file__).resolve().parent.parent / 'dist'
items = json.loads((root / 'og.json').read_text(encoding='utf-8')); art = json.loads((root / 'og-art.json').read_text(encoding='utf-8'))
HTML = f"""<!doctype html><meta charset=utf-8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=IBM+Plex+Sans+KR:wght@400;600;700&display=block">
<style>*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;overflow:hidden;color:#1b1424;font-family:'IBM Plex Sans KR';word-break:keep-all}}
#a{{display:grid;grid-template-columns:470px 1fr;height:630px;align-items:center}}.f{{display:grid;justify-items:center}}.eyes{{width:350px}}.f .n{{width:270px;margin-top:-30px}}.mouth{{width:150px}}
.e-sniff,.e-like,.e-hate,.m-sniff,.m-like,.m-hate{{display:none}}h1{{font-weight:700;letter-spacing:-.04em;line-height:1.15;padding-right:50px}}.home h1{{font-family:'Bagel Fat One';font-weight:400;font-size:112px}}
h1 i{{font-style:normal;color:transparent;-webkit-text-stroke:5px #1b1424}}p{{font-size:34px;line-height:1.4;margin-top:20px;padding-right:60px}}.x{{display:flex;gap:10px;margin-top:22px}}.x svg{{width:112px}}small{{position:absolute;right:44px;bottom:30px;font:400 30px 'Bagel Fat One'}}.home small{{display:none}}.jar{{height:570px;width:auto}}</style>
{art['defs']}<div id=a></div><span style="font-family:'Bagel Fat One'">가A</span><b style="font-family:'IBM Plex Sans KR'">가</b>"""
JS = """({o,art})=>{document.body.className=o.kind;document.body.style.background=o.bg;const u=i=>`<svg viewBox="0 0 216 208"><use href="#i-${i}"/></svg>`,e=document.createElement('h1');e.textContent=o.title;
if(o.kind==='home')e.innerHTML='AI는 <i>코</i>가 없다';else e.style.fontSize=(o.title.length>22?54:o.title.length>13?66:86)+'px';const p=document.createElement('p');p.textContent=o.sub;const a=document.getElementById('a');
a.innerHTML=`<div class=f>${o.jar||`${art.eyes}<div class=n>${u(o.icons[0])}</div>${art.mouth}`}</div><div class=t></div>`;const t=a.querySelector('.t');t.append(e);if(o.kind==='p')t.insertAdjacentHTML('beforeend',`<div class=x>${o.icons.map(u).join('')}</div>`);t.append(p);t.insertAdjacentHTML('beforeend','<small>AI는 코가 없다</small>');return document.fonts.ready.then(()=>1)}"""
def work(part):
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge' if sys.platform == 'win32' else None); pg = b.new_page(viewport={'width': 1200, 'height': 630})
        pg.set_content(HTML, wait_until='networkidle')
        for o in part:
            if o.get('bottle'): o['jar'] = (root / o['bottle']).read_text(encoding='utf-8').replace('<svg ', '<svg class=jar ', 1)
            pg.evaluate(JS, {'o': o, 'art': art}); pg.screenshot(path=str(root / o['file']))
        b.close()
def icons():
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge' if sys.platform == 'win32' else None)
        for n in (192, 512):
            pg = b.new_page(viewport={'width': n, 'height': n})
            pg.set_content(f"<style>*{{margin:0}}body{{background:#ffc82e;display:grid;justify-items:center;align-content:center;height:100vh;overflow:hidden}}.eyes{{width:78vw}}.n{{width:52vw;margin-top:-7vw}}.e-sniff,.e-like,.e-hate{{display:none}}</style>{art['defs']}{art['eyes']}<svg class=n viewBox='0 0 216 208'><use href='#i-pencil'/></svg>"); pg.screenshot(path=str(root / f'icon-{n}.png'))
        b.close()
t = time.time(); n = 4
with ThreadPoolExecutor(n + 1) as ex: k = ex.submit(icons); list(ex.map(work, [items[i::n] for i in range(n)])); k.result()
print(f'미리 보기 그림 {len(items)}장, {time.time() - t:.0f}초')
