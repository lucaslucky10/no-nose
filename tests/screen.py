"""진짜 브라우저로 화면과 동작을 본다. 서버가 dist를 4173 포트로 보여 주고 있어야 한다."""
import os, sys, time, json
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8'); U = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4173/'
D = json.load(open('data/perfumes.json', encoding='utf-8')); WEEK = '{}월 {}일'.format(*map(int, D['week'].split('-')[1:])); SETS = [{t[0] for t in p['things']} for p in D['perfumes']]
def dead():
    """좋아요 하나와 싫어요 몇 개로 남는 향수가 없게 만드는 조합을 이번 주 데이터에서 찾는다."""
    best = None
    for a in {i for s in SETS for i in s}:
        rest = [s - {a} for s in SETS if a in s]; hate = []
        if not all(rest): continue
        while rest: b = max({i for s in rest for i in s}, key=lambda i: (sum(i in s for s in rest), i)); hate.append(b); rest = [s for s in rest if b not in s]
        if best is None or (len(hate), a) < (len(best[1]), best[0]): best = (a, hate)
    return best
SMALL = """()=>[...document.querySelectorAll('button,input,summary,.sq,#all a')].filter(e=>e.offsetParent&&!e.closest('.small')).map(e=>[e.className||e.tagName,e.getBoundingClientRect()]).filter(([,r])=>r.width&&(r.width<44||r.height<43.5)).map(([n,r])=>n+' '+Math.round(r.width)+'x'+Math.round(r.height)).slice(0,5)"""
WIDE = "()=>document.documentElement.scrollWidth-document.documentElement.clientWidth"
def pick(pg, seq):
    for c in seq: pg.click({'y': '.yes', 'n': '.no', 'x': '.skip'}[c]); pg.wait_for_timeout(950)
def tiny(new): yield from sizes(new, [(320, 568), (360, 640)])
def small(new): yield from sizes(new, [(375, 667), (390, 844)])
def large(new): yield from sizes(new, [(768, 1024), (1024, 768), (1440, 900)])
def sizes(new, screens):
    for w, h in screens:
        pg = new(w, h)
        for path in ['', 'p/santal-33/', 'p/%EB%B9%84%EC%9A%98%EB%93%9C-%EB%94%A5-%EB%AA%A8%EC%9D%B4%EC%8A%A4%EC%B2%98-%EC%8A%A4%EB%AC%B4%EB%94%A9-%EB%B0%94%EB%94%94%EB%AF%B8%EC%8A%A4%ED%8A%B8/', 't/pencil/']:
            r = pg.goto(U + path); yield f'{w} {path[:14] or "첫 화면"} 열림', r.status == 200
            yield f'{w} {path[:14] or "첫 화면"} 가로 넘침 없음', pg.evaluate(WIDE) <= 0
            if w < 500: s = pg.evaluate(SMALL); yield f'{w} {path[:14] or "첫 화면"} 단추 44px {s}', not s
        pg.goto(U); b = pg.locator('.yes').bounding_box(); yield f'{w} 첫 화면 안에 좋아요 단추', b['y'] + b['height'] < h
def flow(new):
    pg = new(390, 844); pg.goto(U); pg.wait_for_timeout(300)
    before = pg.inner_text('#top'); pick(pg, 'yn'); yield '고르면 결과가 바뀜', pg.inner_text('#top') != before and '좋아요 깎은 연필' in pg.inner_text('#rs')
    yield '남은 수 표시', '줄었어요' in pg.inner_text('.say') and '보기' in pg.inner_text('.go')
    names = pg.eval_on_selector_all('#top .sq span', 'e=>e.map(x=>x.textContent)'); yield '싫은 냄새가 결과에 없음', '갓 빤 수건' not in names and '깎은 연필' in names
    pg.reload(); pg.wait_for_timeout(300); yield '다시 와도 기억함', '기억' in pg.inner_text('.say') and '깎은 연필' in pg.inner_text('#rs')
    pg.evaluate("()=>{const k='no-nose-1',o=JSON.parse(localStorage[k]);o.week='2026-12-13';o.ids=o.ids.slice(5);localStorage[k]=JSON.stringify(o)}"); pg.reload(); pg.wait_for_timeout(300); yield '새로 들어온 향수 알림', '5개가 새로' in pg.inner_text('.say')
    pg.click('.nose'); pg.wait_for_timeout(200); yield '코를 누르면 킁킁', pg.get_attribute('.face', 'data-mood') == 'sniff' and '아무 냄새도' in pg.inner_text('.say')
    pg.wait_for_timeout(1500); pg.click('.reset'); yield '처음부터', 'AI가 가장 많이' in pg.inner_text('#rt')
def play(new):
    pg = new(390, 844); pg.goto(U); pg.wait_for_timeout(400); n = pg.locator('.nose').bounding_box(); x, y = n['x'] + n['width'] / 2, n['y'] + n['height'] / 2
    def drag(d): pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + d / 2, y, steps=4); pg.mouse.move(x + d, y, steps=4); m = pg.get_attribute('.face', 'data-mood'); pg.mouse.up(); pg.wait_for_timeout(1000); return m
    m = drag(30); yield '조금 끌면 대답하지 않음', m == 'open' and not pg.is_visible('.go')
    m = drag(120); yield '코를 오른쪽으로 끌면 좋아요', m == 'like' and '좋아요' in pg.inner_text('#rs')
    m = drag(-120); yield '코를 왼쪽으로 끌면 싫어요', m == 'hate' and '싫어요' in pg.inner_text('#rs')
    yield '끌어도 가로 넘침 없음', pg.evaluate(WIDE) <= 0
    pg.click('.draw'); pg.wait_for_selector('#card:not([hidden])', timeout=8000); s = pg.evaluate("async()=>{const i=document.querySelector('#card img');await i.decode();return [i.naturalWidth,i.naturalHeight,i.alt]}"); yield f'결과 그림 {s[0]}x{s[1]}', s[:2] == [1080, 1350] and len(s[2]) > 12
    with pg.expect_download() as d: pg.click('#card a')
    yield '그림 저장 ' + d.value.suggested_filename, d.value.suggested_filename.endswith('.png')
    pg.click('.reset'); q = pg.eval_on_selector_all('#ask option', 'o=>o.map(x=>x.value)')[1]; want = {p['name'] for p in D['perfumes'] if any(s['q'] == q for s in p['said'])}
    pg.select_option('#ask', q); names = pg.eval_on_selector_all('#top h3 a', "a=>a.map(x=>[...x.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join('').trim())"); yield '질문을 고르면 그 답에 나온 향수만', len(names) == 3 and set(names) <= want
    pg.reload(); pg.wait_for_timeout(300); yield '고른 질문을 기억함', pg.input_value('#ask') == q
    pg.goto(U + f'#y=pencil&s={q}'); pg.reload(); pg.wait_for_timeout(300); yield '받은 링크에 질문도 담김', pg.input_value('#ask') == q
    pg.goto(U + 'p/santal-33/'); yield '향수 쪽에 그린 병이 뜸', pg.evaluate("async()=>{const i=document.querySelector('.look .drawn');await i.decode();return i.naturalWidth>100}")
    pg.goto(U); s = pg.evaluate("async()=>{const a=[...document.querySelectorAll('#all img')];let bad=0;await Promise.all(a.map(async i=>{i.loading='eager';try{await i.decode()}catch{bad++}}));return [a.length,bad]}"); yield f'목록의 그린 병 {s[0]}개가 모두 뜸', s[0] > 0 and s[1] == 0
def limits(new):
    pg = new(390, 844); a, hate = dead(); pg.goto(U + f'#y={a}&n={".".join(hate)}'); pg.wait_for_timeout(300); yield '남은 향수가 없을 때 안내', '없어요' in pg.inner_text('#rt') and '풀기' in pg.inner_text('#top')
    pg.click(f'[data-free={hate[-1]}]'); yield '풀면 다시 나옴', pg.locator('#top li.big').count() > 0
    pg.goto(U); pg.goto(U + '#y=pencil'); pg.reload(); pg.wait_for_timeout(200); yield '받은 결과 링크', '다른 사람' in pg.inner_text('.say') and pg.evaluate("()=>!(localStorage['no-nose-1']||'').includes('\"pencil\":1')")
    pg.click('.reset'); pg.click('.no'); pg.wait_for_timeout(950); pg.reload(); pg.wait_for_timeout(200); yield '받은 링크를 보다가 내가 고르면 저장됨', '싫어요 깎은 연필' in pg.inner_text('#rs')
    pg.goto(U + '#y=towel'); pg.reload(); pg.click('.reset'); yield '받은 링크를 봐도 내 결과가 남음', '싫어요 깎은 연필' in pg.inner_text('#rs'); pg.goto(U + '#y=pencil'); pg.reload(); pg.wait_for_timeout(200)
    pg.fill('#find', '상 탈'); n = pg.locator('#all li:visible').count(); yield f'이름 찾기 {n}개', 0 < n < 6
    pg.fill('#find', ''); first = pg.locator('#all li:visible').count(); pg.click('#abc [data-l="ㅂ"]'); some = pg.eval_on_selector_all('#all li:not([hidden])', 'e=>e.map(x=>x.dataset.l)'); yield f'처음에는 자주 나온 {first}개, 첫 글자를 누르면 그 글자 {len(some)}개만', first == 30 and len(some) > 0 and set(some) == {'ㅂ'}
    pg.click('#abc [data-l=""]'); yield '모두 누르면 전부 보임', pg.locator('#all li:visible').count() == len(D['perfumes'])
    pg.fill('#find', '없는향수'); yield '찾는 향수가 없을 때', '나오지 않았어요' in pg.inner_text('#cnt')
    pg.evaluate("()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(1)},configurable:true})}"); pg.click('.memo'); pg.wait_for_timeout(100); m = pg.input_value('#memo'); yield '복사가 막혀도 메모가 보임', pg.is_visible('#memo') and m.startswith('시향할 향수') and '#y=pencil' in m
    pg.goto(U + '#y='); pg.reload(); pick(pg, 'x' * 14); yield '모두 집에 없어도 멈추지 않음', '다 맡았어요' in pg.inner_text('.say') and pg.locator('#top li.big').count() == 3
def net(new):
    say = lambda pg: pg.inner_text('#fresh')
    for name, f, want in [('500', lambda r: r.fulfill(status=500), '확인하지 못했'), ('끊김', lambda r: r.abort(), '확인하지 못했'), ('한도 초과', lambda r: r.fulfill(json={'ok': False, 'message': 'GenRank 요청 한도를 다 써서 새 답을 받지 못했어요.'}), '한도'), ('깨진 답', lambda r: r.fulfill(body='<html>'), '확인하지 못했')]:
        pg = new(390, 844); pg.route('**/status.json', f); pg.goto(U); pg.wait_for_timeout(1900); yield f'{name}: {say(pg)}', want in say(pg) and WEEK in say(pg); pg.click('.yes'); yield f'{name}에도 고르기 됨', pg.is_visible('.go')
def slow(new):
    held = []; say = lambda pg: pg.inner_text('#fresh')
    pg = new(390, 844); n = []; pg.route('**/status.json', lambda r: (n.append(1), r.abort() if len(n) == 1 else r.continue_())); pg.goto(U); pg.wait_for_timeout(2200); yield '한 번 끊겨도 다시 시도해서 확인', len(n) == 2 and '못했' not in say(pg)
    pg = new(390, 844); pg.route('**/status.json', lambda r: held.append(r)); pg.goto(U, wait_until='domcontentloaded'); pg.wait_for_timeout(2300); yield '느릴 때: ' + say(pg), '확인하는 중' in say(pg); pg.wait_for_timeout(5000); yield '계속 느리면 포기하고 안내', '확인하지 못했' in say(pg); pg.unroute_all(behavior='ignoreErrors')
    pg = new(390, 844, js=False); pg.goto(U); yield '스크립트가 꺼져도 결과와 목록이 보임', pg.locator('#top li').count() == 3 and pg.locator('#all li').count() > 100
def work(fn):
    out = []; t0 = time.time()
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge' if sys.platform == 'win32' else None); errs = []
        def new(w, h, js=True):
            pg = b.new_context(viewport={'width': w, 'height': h}, java_script_enabled=js, reduced_motion='no-preference').new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); return pg
        for r in fn(new): out.append(r)
        out.append((f'{fn.__name__} 스크립트 오류 {errs}', not errs)); b.close()
    took[fn.__name__] = round(time.time() - t0); return out
t = time.time(); took = {}; GROUPS = (slow, net, limits, play, flow, tiny, small, large)
with ThreadPoolExecutor(min(8, max(2, (os.cpu_count() or 4) // 2))) as ex: res = [x for f in [ex.submit(work, f) for f in GROUPS] for x in f.result()]
bad = [n for n, ok in res if not ok]; print(f'화면 검사 {len(res)}개 중 {len(res) - len(bad)}개 통과, {time.time() - t:.0f}초 {took}'); [print('  실패:', n) for n in bad]; sys.exit(bool(bad))
