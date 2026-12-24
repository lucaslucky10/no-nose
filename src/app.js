import { rank, nextThing, encode, decode } from './match.js';
import { row, full, day, h } from './view.js'; import { card } from './card.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const D = JSON.parse($('#data').textContent), T = Object.fromEntries(D.things.map(t => [t.id, t])), IDS = D.things.map(t => t.id);
const KEY = 'no-nose-1', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
const store = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch { return false; } };
const only = o => Object.fromEntries(Object.entries(o ?? {}).filter(([id]) => T[id])), some = o => Object.values(o).some(Boolean);
const old = load(), guest = decode(location.hash, IDS); let mine = only(old.picks), last = { picks: only(old.last?.picks), ask: old.last?.ask };
// 새로고침하면 새로 시작한다. 지난 결과는 last에 두고 얼굴 아래 단추로 되살린다. 뒤로 가기나 다시 찾아온 때에는 그대로 이어서 한다
const again = performance.getEntriesByType('navigation')[0]?.type === 'reload' && !document.wasDiscarded && !Object.keys(guest).length;
if (again) { if (some(mine)) last = { picks: mine, ask: old.ask }; mine = {}; old.ask = ''; history.scrollRestoration = 'manual'; scrollTo(0, 0); addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; }); }
let isGuest = Object.keys(guest).length > 0, picks = isGuest ? guest : mine, now = 0, busy = false, wide = false, over = false;
const ask = $('#ask'), known = s => (s && [...ask.options].some(o => o.value === s) ? s : '');
ask.value = known(isGuest ? new URLSearchParams(location.hash.slice(1)).get('s') : old.ask);
const pool = () => (ask.value ? D.perfumes.filter(p => p.qs.includes(ask.value)) : D.perfumes), sorted = () => rank(pool(), picks);
const face = $('.face'), say = $('.say'), nose = $('.nose');
const next = () => (Object.keys(picks).length ? IDS.indexOf(nextThing(pool(), picks, IDS)) : 0);
const save = () => { if (!isGuest) store({ picks, ask: ask.value, week: D.week, ids: D.perfumes.map(p => p.id), last }); };

function show(i, drop = true) {
  now = i; const t = T[IDS[i]];
  document.documentElement.style.setProperty('--bg', t.bg);
  $('.nose use').setAttribute('href', '#i-' + t.id); nose.setAttribute('aria-label', '코 누르기');
  $('.face').setAttribute('aria-label', `코 자리에 ${t.name}이 달린 얼굴`);
  $('.item b').textContent = t.name; $('.item span').textContent = t.how;
  $('.why p').innerHTML = `AI 답에 ‘${h(t.word)}’ 같은 말이 나온 향수 ${t.n}개를 이 물건으로 바꿨어요. ${h(t.why)}${t.src ? ` <a href="${t.src}">근거(위키백과)</a>` : ''}`;
  $('.why').open = false; if (drop && !calm) { const n = $('.nose'); n.classList.remove('drop'); void n.offsetWidth; n.classList.add('drop'); }
  mood('open'); end(false); $$('.tray [data-i]').forEach((b, j) => b.setAttribute('aria-current', j === i)); tray();
}
// 다 맡은 화면: 코 자리에 1등 향수병을 달고, 좋아요와 싫어요 대신 결과 보기와 처음부터 다시를 놓는다. 물건 줄에서 하나를 누르면 다시 맡을 수 있다
function end(on = true) {
  over = on; face.toggleAttribute('data-over', on); $('.done').hidden = !on; $('.skip').hidden = $('.why').hidden = on; $('.go').hidden = on || !some(picks); buttons();
  const none = !some(picks), win = on && !none && sorted().list[0]?.p, img = $('.nose img'); img.hidden = !win?.d; $('.nose svg').toggleAttribute('hidden', !!win?.d); if (!on) return;
  if (win?.d) { img.src = `bottles/${encodeURIComponent(win.id)}.svg`; if (!calm) { nose.classList.remove('drop'); void nose.offsetWidth; nose.classList.add('drop'); } }
  mood(win ? 'like' : 'open'); say.textContent = ''; face.setAttribute('aria-label', win ? `코 자리에 ${full(win)} 병이 달린 얼굴` : '얼굴'); nose.setAttribute('aria-label', '결과 보기');
  $('.item b').textContent = win ? full(win) : none ? '맡은 물건이 없어요' : '남은 향수가 없어요';
  $('.item span').textContent = win ? '다 맡았어요. 매장에서 이 향수부터 뿌려 보세요.' : none ? 'AI가 가장 많이 말한 향수를 대신 보여 드려요.' : '싫어한 냄새 하나를 풀면 다시 나와요.';
  $$('.tray [data-i]').forEach(b => b.setAttribute('aria-current', false));
}
// 물건 줄: 접혀 있을 때는 지금 것과 고른 것을 먼저 넣고, 남는 자리를 많이 나온 물건으로 채워 13개만 보인다
function tray() {
  const keep = new Set([...new Set([IDS[now], ...Object.keys(picks).reverse(), ...IDS])].slice(0, 13)), b = $('.tray .all');
  $$('.tray [data-i]').forEach((x, j) => { x.hidden = !wide && !keep.has(IDS[j]); });
  $('.tray').classList.toggle('wide', wide); b.setAttribute('aria-expanded', wide); b.textContent = wide ? '접기' : `+${IDS.length - 13}`; b.setAttribute('aria-label', wide ? '물건 줄 접기' : `물건 ${IDS.length}개 모두 보기`);
}
// 얼굴 아래 단추 하나가 때에 따라 처음부터 다시, 지난 결과 보기, 나도 맡아 보기가 된다
function buttons() {
  const b = $('.sub .again'), any = Object.keys(picks).length > 0; b.hidden = over || !(isGuest || any || some(last.picks));
  b.textContent = isGuest ? '나도 맡아 보기' : any ? '처음부터 다시' : '지난 결과 보기'; $('.done .again').textContent = isGuest ? '나도 맡아 보기' : '처음부터 다시';
}
const mood = m => { face.dataset.mood = m; };
function answer(v) {
  if (busy || over) return; const id = IDS[now]; if (v === null) picks[id] = 0; else picks[id] = v;
  save(); draw(); if (v) navigator.vibrate?.(v > 0 ? 25 : [18, 40, 18]); const n = next();
  if (v) { mood(v > 0 ? 'like' : 'hate'); say.textContent = v > 0 ? `${T[id].name}, 좋은 냄새군요.` : `${T[id].name}이 든 향수는 뺄게요.`.replace(/([가-힣])이 든/, (_, c) => c + ((c.charCodeAt(0) - 44032) % 28 ? '이' : '가') + ' 든'); }
  busy = true; setTimeout(() => { busy = false; if (n < 0) end(); else { show(n); say.textContent = left(); } }, v ? (calm ? 500 : 850) : 120);
}
function sniff() {
  if (over) { $('.see').click(); return; } if (busy) return; busy = true; mood('sniff'); sound(); say.textContent = '킁킁. 저는 아무 냄새도 안 나요. 맡아 보고 좋으면 오른쪽, 싫으면 왼쪽으로 코를 밀어 주세요.';
  setTimeout(() => { busy = false; mood('open'); }, 1500);
}
const left = () => { const { list } = sorted(), like = Object.values(picks).includes(1); return !some(picks) ? D.hello : !list.length ? '남은 향수가 없어요. 싫어요 하나를 풀어 보세요.' : like ? `${list[0].p.name}, 지금 1등이에요.` : `향수 ${pool().length}개 중 ${list.length}개가 남았어요.`; };
let more = false;
function draw() {
  const like = IDS.filter(i => picks[i] === 1), hate = IDS.filter(i => picks[i] === -1), picked = like.length + hate.length;
  $$('.tray [data-i]').forEach((b, j) => { const v = picks[IDS[j]]; b.dataset.v = v === 1 ? 'y' : v === -1 ? 'n' : v === 0 ? 'x' : ''; b.setAttribute('aria-label', T[IDS[j]].name + (v === 1 ? ', 좋아요' : v === -1 ? ', 싫어요' : v === 0 ? ', 집에 없음' : '')); });
  const { list, dropped } = sorted(), go = $('.go'); $('#card').hidden = true; $('.draw').hidden = !list.length;
  go.hidden = !picked || over; go.textContent = list.length ? `남은 향수 ${list.length}개 보기` : '결과 보기';
  $('.tools').hidden = !picked; $('#out').hidden = !dropped.length; buttons(); tray();
  if (!picked) { $('#rt').textContent = ask.value ? '이 질문에 AI가 답한 향수' : D.rt; $('#rs').textContent = D.rs; $('#top').innerHTML = list.slice(0, 3).map(x => row(x, T, '', true)).join(''); $('#rest').innerHTML = more && ask.value ? list.slice(3, 33).map(x => row(x, T, '')).join('') : ''; $('.more').hidden = more || !ask.value || list.length < 4; $('.more').textContent = `다음 ${list.length - 3}개 더 보기`; return; }
  $('#rt').textContent = !list.length ? '남은 향수가 없어요' : isGuest ? '맡아 본 사람에게 어울리는 향수' : like.length ? '이 향수부터 맡아 보세요' : '싫은 냄새를 뺀 향수';
  $('#rs').textContent = [like.length && `좋아요 ${like.map(i => T[i].name).join(', ')}`, hate.length && `싫어요 ${hate.map(i => T[i].name).join(', ')}`].filter(Boolean).join('. ') + '.';
  $('#top').innerHTML = list.length ? list.slice(0, 3).map(x => row(x, T, '', true)).join('') : `<li class="none"><p>${ask.value ? '이 질문에 나온 향수 가운데는 없어요. 질문을 풀면 다른 향수가 나올 수 있어요.' : '좋아한 냄새가 든 향수에 싫어한 냄새도 같이 들어 있어요. 싫어요 하나를 풀면 다시 나와요.'}</p>${ask.value ? '<button data-all>모든 질문에서 찾기</button>' : ''}${hate.map(i => `<button data-free="${i}">${T[i].name} 풀기</button>`).join('')}</li>`;
  $('#rest').innerHTML = more ? list.slice(3, 33).map(x => row(x, T, '')).join('') : '';
  $('.more').hidden = more || list.length < 4; $('.more').textContent = `다음 ${Math.min(30, list.length - 3)}개 더 보기`;
  $('#out summary').textContent = `뺀 향수 ${dropped.length}개`;
  $('#out ul').innerHTML = dropped.map(({ p, bad }) => `<li>${h(full(p))} <span>${bad.map(i => T[i].name).join(', ')}</span></li>`).join('');
}
const link = () => location.href.split('#')[0] + '#' + encode(picks) + (ask.value ? '&s=' + ask.value : '');
async function copy(text, ok) {
  try { await navigator.clipboard.writeText(text); note(ok); } catch { const b = $('#memo'); b.hidden = false; b.value = text; b.focus(); b.select(); note('자동 복사가 막혀 있어요. 아래 글을 길게 눌러 복사하세요.'); }
}
const note = t => { $('.note').textContent = t; };
$('.yes').onclick = () => answer(1); $('.no').onclick = () => answer(-1); $('.skip').onclick = () => answer(null);
ask.onchange = () => { more = false; save(); draw(); const n = next(); if (over && n >= 0) { show(n); say.textContent = left(); } else if (over) end(); };
$('.tray').onclick = e => { const b = e.target.closest('button'); if (!b || busy) return; if (b.matches('.all')) { wide = !wide; tray(); if (wide && matchMedia('(max-width:959px)').matches) $('.tray').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); return; } say.textContent = ''; show(+b.dataset.i); };
$('.more').onclick = () => { more = true; draw(); };
$('#top').onclick = e => { if (e.target.matches('[data-all]')) { ask.value = ''; ask.onchange(); return; } const id = e.target.dataset?.free; if (id) { delete picks[id]; save(); draw(); show(IDS.indexOf(id)); } };
$('.go').onclick = $('.see').onclick = () => $('#result').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
// 받은 결과를 보다가 누르면 내가 전에 고른 것으로 돌아가고, 내 결과에서 누르면 비운다
function restart() {
  if (busy) return; const back = !isGuest && !Object.keys(picks).length && some(last.picks);
  if (isGuest) { picks = mine; ask.value = known(old.ask); } else if (back) { picks = { ...last.picks }; ask.value = known(last.ask); } else { if (some(picks)) last = { picks, ask: ask.value }; picks = {}; ask.value = ''; }
  isGuest = false; more = false; $('.reset').textContent = '처음부터 다시'; save(); history.replaceState(null, '', location.pathname); draw(); const n = next();
  if (n < 0) end(); else { show(n); say.textContent = left(); } note(''); scrollTo(0, 0);
}
$('.reset').onclick = restart; $$('.again').forEach(b => { b.onclick = restart; });
$('.memo').onclick = () => {
  const { list } = sorted(), hate = IDS.filter(i => picks[i] === -1).map(i => T[i].word);
  copy(['시향할 향수', ...list.slice(0, 3).map((x, i) => `${i + 1}. ${full(x.p)}`), hate.length ? `피할 향: ${hate.join(', ')}` : '', link()].filter(Boolean).join('\n'), '복사했어요. 매장 직원에게 그대로 보여 주면 돼요.');
};
$('.share').onclick = async () => { if (navigator.share) { try { await navigator.share({ title: 'AI는 코가 없다', url: link() }); return; } catch (e) { if (e.name === 'AbortError') return; } } copy(link(), '결과 링크를 복사했어요.'); };
let file;
$('.draw').onclick = async () => {
  const b = $('.draw'), box = $('#card'); b.disabled = true; note('그림을 그리는 중이에요.');
  try {
    const blob = await card({ like: IDS.filter(i => picks[i] === 1), hate: IDS.filter(i => picks[i] === -1), list: sorted().list, T, host: (location.host + location.pathname).replace(/\/(index\.html)?$/, '') });
    file = new File([blob], '내 코가 고른 향수.png', { type: 'image/png' }); const u = URL.createObjectURL(blob), i = $('#card img');
    i.src = u; i.alt = `내 코가 고른 향수: ${sorted().list.slice(0, 3).map(x => full(x.p)).join(', ')}`; $('#card a').href = u; $('.send').hidden = !navigator.canShare?.({ files: [file] }); box.hidden = false; note(''); await i.decode(); box.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  } catch { note('이 브라우저에서는 그림을 만들지 못했어요. 결과 링크를 보내 주세요.'); } finally { b.disabled = false; }
};
$('.send').onclick = () => navigator.share({ files: [file] }).catch(() => {});
// 코를 옆으로 끌면 대답, 그냥 누르면 킁킁
let from = null, dx = 0, moved = false;
nose.onpointerdown = e => { if (busy || over || e.button) return; from = e.clientX; dx = 0; moved = false; nose.classList.remove('drop'); nose.setPointerCapture(e.pointerId); };
nose.onpointermove = e => { if (from === null) return; dx = e.clientX - from; if (Math.abs(dx) > 8) moved = true; if (!moved) return; nose.classList.add('drag'); nose.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; mood(Math.abs(dx) < 70 ? 'open' : dx > 0 ? 'like' : 'hate'); };
const drop = ok => { if (from === null) return; from = null; nose.classList.remove('drag'); nose.style.transform = ''; if (ok && Math.abs(dx) >= 70) answer(dx > 0 ? 1 : -1); else if (moved) mood('open'); };
nose.onpointerup = () => drop(true); nose.onpointercancel = () => drop(false); nose.onclick = () => { if (!moved) sniff(); moved = false; };
let ac;
function sound() { // 숨 들이마시는 소리 두 번
  try {
    ac ??= new AudioContext(); const n = Math.round(ac.sampleRate * .2), b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n) ** 2;
    for (const d of [0, .32]) { const t = ac.currentTime + d, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2400, t + .2); g.gain.value = .12; s.connect(f).connect(g).connect(ac.destination); s.start(t); }
  } catch { /* 소리가 안 나도 괜찮다 */ }
}
// 선반: 이름을 넣으면 전체에서 찾고, 비우면 고른 첫 글자(처음에는 자주 나온 향수)만 보인다
const find = $('#find'), rows = $$('#all li'), abc = $$('#abc button'); let part = 'often';
function shelf() {
  const q = find.value.replace(/\s/g, '').toLowerCase(); let n = 0;
  for (const r of rows) { const ok = q ? r.dataset.k.includes(q) : !part || (part === 'often' ? 'often' in r.dataset : r.dataset.l === part); r.hidden = !ok; n += ok; }
  for (const b of abc) b.setAttribute('aria-pressed', !q && b.dataset.l === part);
  $('#cnt').textContent = q ? (n ? `${n}개 찾음` : `‘${find.value.trim()}’은 지금까지 모은 AI 답에 나오지 않았어요. 브랜드 이름만 넣어 보세요.`) : n < rows.length ? `${rows.length}개 중 ${n}개` : `${n}개`;
}
find.oninput = shelf;
$('#abc').onclick = e => { const b = e.target.closest('button'); if (b) { part = b.dataset.l; find.value = ''; shelf(); } };
document.onkeydown = e => { if (e.target.matches('input,textarea,select') || e.metaKey || e.ctrlKey) return; if (e.key === 'ArrowRight') answer(1); if (e.key === 'ArrowLeft') answer(-1); };

// 새 답을 받아 왔는지 알려 주는 파일. 느리거나 실패해도 위 기능은 그대로 쓸 수 있다.
async function status() {
  const el = $('#fresh'), slow = setTimeout(() => { el.textContent = '새 답이 있는지 확인하는 중이에요. 기다리지 않고 바로 써도 돼요.'; }, 1500);
  const end = AbortSignal.timeout(6000);
  try {
    const once = async () => { const x = await fetch('status.json', { cache: 'no-cache', signal: end }); if (!x.ok) throw new Error(x.status); return x; };
    const r = await once().catch(async e => { if (end.aborted) throw e; await new Promise(ok => setTimeout(ok, 1200)); return once(); }); // 잠깐 끊긴 것일 수 있어 한 번 더
    const s = await r.json(); el.textContent = s.ok ? el.dataset.ok : `${s.message} 지금은 ${day(D.week)} 주까지의 답을 보여 드려요.`; el.classList.toggle('warn', !s.ok);
  } catch { el.textContent = `새 답이 있는지 확인하지 못했어요. ${day(D.week)} 주까지의 답을 보여 드려요.`; el.classList.add('warn'); } finally { clearTimeout(slow); }
}
draw(); shelf();
const had = Object.values(picks).filter(Boolean).length, tried = Object.keys(picks).length, fresh = old.ids ? D.perfumes.filter(p => !old.ids.includes(p.id)).length : 0, first = next();
if (isGuest) { say.textContent = '다른 사람이 맡아 본 결과예요.'; $('.reset').textContent = '나도 맡아 보기'; }
else if (again && some(last.picks)) say.textContent = '새로 시작했어요. 지난 결과도 남겨 뒀어요.';
else if (had) say.textContent = old.week !== D.week && fresh ? `지난번에 맡은 ${had}개를 기억해요. 그 뒤로 향수 ${fresh}개가 새로 들어왔어요.` : `지난번에 맡은 ${had}개를 기억하고 있어요. 이어서 맡아 보세요.`;
if (first >= 0) show(tried ? first : 0); else end();
save(); status(); document.documentElement.classList.add('ready');
