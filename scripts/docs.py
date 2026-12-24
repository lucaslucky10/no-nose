"""README에 넣을 휴대폰 화면 다섯 장을 찍는다. 서버가 켜져 있어야 한다."""
import sys, base64
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
# 결과 그림에 사이트 주소가 찍히므로, 주소는 실제 사이트로 두고 내용은 내 컴퓨터의 서버에서 가져온다
U, LOCAL = 'https://lucaslucky10.github.io/no-nose/', 'http://127.0.0.1:4173/'
def shot(job):
    name, path, pick, sel = job
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge' if sys.platform == 'win32' else None); pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1.5); pg.route(U + '**', lambda r: r.fulfill(response=pg.request.get(r.request.url.replace(U, LOCAL)))); pg.goto(U + path); pg.wait_for_timeout(700)
        for c in pick: pg.click(c); pg.wait_for_timeout(950)
        if name == 'card':
            pg.click('.draw'); pg.wait_for_selector('#card:not([hidden])'); pg.wait_for_timeout(400)
            open('docs/card.png', 'wb').write(base64.b64decode(pg.evaluate("async()=>{const b=await(await fetch(document.querySelector('#card img').src)).blob(),i=await createImageBitmap(b),c=document.createElement('canvas');c.width=540;c.height=675;c.getContext('2d').drawImage(i,0,0,540,675);return c.toDataURL('image/png').split(',')[1]}")))
        else:
            if sel: pg.evaluate("s=>document.querySelector(s).scrollIntoView()", sel); pg.wait_for_timeout(300)
            pg.screenshot(path=f'docs/{name}.png')
        b.close()
Y, N = '.yes', '.no'
with ThreadPoolExecutor(6) as ex: list(ex.map(shot, [('phone-1', '', [], None), ('phone-2', '', [Y, N, Y], None), ('phone-3', '', [Y, N, N, N, N, Y, N], '#top'), ('phone-4', 'p/santal-33/', [], None), ('phone-5', '', [], '.split'), ('card', '', [Y, N, Y, Y], None)]))
