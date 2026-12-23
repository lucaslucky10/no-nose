"""병 그림 모아 보기: python scripts/sheet.py <묶음 이름|all> [향수 번호]  → shots/<이름>.png"""
import subprocess, sys, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'shots'; out.mkdir(parents=True, exist_ok=True)
g, one = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None
js = '''import fs from 'node:fs';import {svg} from './src/bottles/kit.mjs';const [g,one]=process.argv.slice(1);
const fs_=g==='all'?fs.readdirSync('src/bottles').filter(f=>f!=='kit.mjs'&&f!=='index.mjs'):[g+'.mjs'];let r='';
for(const f of fs_)for(const [id,p] of Object.entries((await import('./src/bottles/'+f)).default)){if(one&&id!==one)continue;const s=svg(p);
r+=`<div>${s}<i style="background:#fff">${s}</i><b>${id}</b> ${s.length}</div>`}process.stdout.write(r);'''
body = subprocess.run(['node', '--input-type=module', '-e', js, g, *([one] if one else [])], cwd=root, capture_output=True, encoding='utf-8')
if body.returncode: sys.exit(body.stderr)
z = 3 if one else 1
html = f'<meta charset=utf-8><style>body{{margin:14px;background:#fff;font:12px Arial;display:flex;flex-wrap:wrap;gap:14px;width:{640 if one else 1160}px}}div{{position:relative;width:{200*z}px}}div>svg{{width:{200*z}px;height:{260*z}px;display:block}}i svg{{width:48px;height:64px}}i{{position:absolute;right:-8px;top:0}}</style>' + body.stdout
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 660 if one else 1190, 'height': 400}); pg.set_content(html)
    f = out / f'{one or g}.png'; pg.screenshot(path=str(f), full_page=True); b.close(); print(f)
