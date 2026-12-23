"""화면 그림 찍기: python scripts/shot.py <주소> <저장 이름> [너비 높이] [--full] [--js "코드"]"""
import sys, pathlib
from playwright.sync_api import sync_playwright
a = sys.argv[1:]; js = a[a.index('--js') + 1] if '--js' in a else None; full = '--full' in a
w, h = (int(a[2]), int(a[3])) if len(a) > 3 and a[2].isdigit() else (390, 844)
url = a[0] if a[0].startswith('http') else pathlib.Path(a[0]).resolve().as_uri()
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge'); pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2 if w < 700 else 1)
    err = []; pg.on('pageerror', lambda e: err.append(str(e))); pg.on('console', lambda m: err.append(m.text) if m.type == 'error' else None)
    pg.goto(url); pg.wait_for_timeout(1500)
    if js: print(pg.evaluate(js)); pg.wait_for_timeout(1300)
    pg.screenshot(path=a[1], full_page=full); b.close(); print('오류', err)
