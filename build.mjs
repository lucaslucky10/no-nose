// 정적 페이지 만들기: node build.mjs  (배포 주소는 SITE_URL 환경변수)
import fs from 'node:fs'; import path from 'node:path';
import { THINGS, KIN } from './src/things.mjs'; import { defs, eyes, mouth } from './src/art.mjs';
import { row, src, h, day, icon, url, full, bottle, drawn, grid, shop, look, blank, GR } from './src/view.js'; import { rank } from './src/match.js';
import { stage, byTime, changes } from './src/order.js'; import { MISNAMED } from './src/names.mjs';
const SITE = (process.env.SITE_URL ?? 'http://localhost:4173').replace(/\/$/, '');
const D = JSON.parse(fs.readFileSync('data/perfumes.json', 'utf8')), F = D.facts, N = D.perfumes.length, S = D.stages;
import { svg } from './src/bottles/kit.mjs'; const DRAW = {}; // 실물을 보고 그린 병
for (const f of fs.readdirSync('src/bottles').filter(f => f !== 'kit.mjs')) Object.assign(DRAW, (await import('./src/bottles/' + f)).default);
// 선반에서 고를 때 쓰는 첫 글자. 된소리는 예사소리에, 한글이 아닌 이름은 A로 모은다
const letter = s => { const c = s.charCodeAt(0) - 44032; return c < 0 || c > 11171 ? 'A' : 'ㄱㄱㄴㄷㄷㄹㅁㅂㅂㅅㅅㅇㅈㅈㅊㅋㅌㅍㅎ'[Math.floor(c / 588)]; };
const count = id => D.perfumes.filter(p => p.things.some(t => t[0] === id)).length;
const things = THINGS.map(({ re, ...t }) => ({ ...t, n: count(t.id) })).filter(t => t.n).sort((a, b) => b.n - a.n);
{ const i = things.findIndex(t => t.id === 'pencil'); if (i > 0) things.unshift(...things.splice(i, 1)); } // 코로 가장 잘 읽히는 연필부터
const T = Object.fromEntries(things.map(t => [t.id, t]));
const top3 = [...things].sort((a, b) => b.n - a.n).slice(0, 3), cover = D.perfumes.filter(p => p.things.some(t => top3.some(x => x.id === t[0]))).length;
const slim = p => { const s = [...p.said].sort((a, b) => /^바디 ?미스트/.test(a.quote) - /^바디 ?미스트/.test(b.quote) || b.things.length - a.things.length || b.week.localeCompare(a.week))[0]; return { id: p.id, brand: p.brand, name: p.name, slug: p.slug, t: byTime(p.things, S), m: p.miss, c: p.said.length, qs: [...new Set(p.said.map(x => x.q))], ...(DRAW[p.id] && { d: 1 }), s: s.quote, ai: s.ai, q: s.q, w: s.week }; };
const P = D.perfumes.map(slim), next = new Date(new Date(D.week + 'T00:00Z').getTime() + 7 * 864e5).toISOString().slice(0, 10);
const W = Object.keys(D.weekly).sort(), span = `${day(W[0])}부터 ${day(D.week)}까지`; // 답변이 있는 주
const hello = '저 대신 맡아 주세요. 세 개만 맡아도 골라 드려요.';
const rt = 'AI가 가장 많이 말한 향수', rs = `물건을 맡고 좋아요나 싫어요를 누르면 이 자리가 내 결과로 바뀝니다. 지금은 ${span} 모은 AI 답에 가장 자주 나온 순서예요.`;
const okText = `${day(D.week)} 주까지 잰 답이에요. 다음 답은 ${day(next)}.`;
const shelf = [...P].sort((a, b) => full(a).localeCompare(full(b), 'ko')), often = new Set(rank(P, {}).list.slice(0, 30).map(x => x.p.id)), letters = [...new Set(shelf.map(p => letter(full(p))))].sort((a, b) => (a === 'A') - (b === 'A') || a.localeCompare(b, 'ko'));
const asks = D.questions.filter(q => P.some(p => p.qs.includes(q.slug)));
const turn = D.perfumes.filter(p => changes(p.things.map(t => t[0]), S));
// AI 여러 곳이 설명한 향수에서 말이 얼마나 갈리는지
const views = p => Object.values(Object.groupBy(p.said, s => s.by)).map(a => [...new Set(a.flatMap(s => s.things))].sort().join()), many = D.perfumes.filter(p => views(p).length >= 3), agree = many.filter(p => new Set(views(p)).size === 1);
const split = many.filter(p => !agree.includes(p)).sort((a, b) => new Set(views(b)).size - new Set(views(a)).size || views(b).length - views(a).length || b.things.length - a.things.length)[0];
const FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap">';
const fav = `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#ffc82e"/><g fill="#1b1424"><circle cx="20" cy="24" r="8"/><circle cx="44" cy="24" r="8"/><path d="M16 46q16 8 32 0" fill="none" stroke="#1b1424" stroke-width="5" stroke-linecap="round"/></g></svg>')}">`;
const pages = [], ogs = [];
function page({ at, title, desc, cls, body, og, bg = '#ffc82e', script = '' }) {
  const base = at ? '../'.repeat(at.split('/').filter(Boolean).length) : '', loc = `${SITE}/${at.split('/').map(encodeURIComponent).join('/')}`;
  const ogName = `og/${pages.length}.png`; ogs.push({ file: ogName, ...og }); pages.push(loc);
  const html = `<!doctype html>
<html lang="ko" style="--bg:${bg}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${h(title)}</title><meta name="description" content="${h(desc)}"><link rel="canonical" href="${loc}"><meta name="theme-color" content="${bg}">
<meta property="og:type" content="website"><meta property="og:locale" content="ko_KR"><meta property="og:title" content="${h(title)}"><meta property="og:description" content="${h(desc)}"><meta property="og:url" content="${loc}"><meta property="og:image" content="${SITE}/${ogName}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="${base}manifest.webmanifest"><link rel="apple-touch-icon" href="${base}icon-192.png">${fav}${FONT}<link rel="stylesheet" href="${base}style.css"></head>
<body class="${cls}">${defs()}${body(base)}${script}</body></html>`;
  const dir = path.join('dist', at); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), html);
}
const foot = base => `<footer><p>${okText}</p><p>향수 이름, 냄새 설명, 답한 AI는 모두 <a href="${GR}/c/products-beauty-fragrance">GenRank 향수 질문 ${D.questions.length}개</a>의 답변 원문에서 가져왔습니다. 향수의 실제 성분표가 아니고, 집에 있는 물건의 냄새도 향수와 똑같지는 않습니다.</p><p>향에 불을 붙이지 말고, 가루는 들이마시지 마세요.</p></footer>`;
const first = things[0], mk = `<svg class="mk mk-y" viewBox="0 0 50 50" aria-hidden="true"><path d="M27 4C10 2 3 14 4 27c2 14 13 20 25 18 13-2 19-13 17-24C44 9 33 3 20 6" fill="none" stroke="#1b1424" stroke-width="4" stroke-linecap="round"/></svg><svg class="mk mk-n" viewBox="0 0 50 50" aria-hidden="true"><path d="M7 8l37 35M43 6L8 45" stroke="#1b1424" stroke-width="5" stroke-linecap="round"/></svg>`;
for (const f of fs.existsSync('dist') ? fs.readdirSync('dist') : []) fs.rmSync('dist/' + f, { recursive: true, force: true }); fs.mkdirSync('dist/og', { recursive: true });

page({ at: '', cls: 'home-page', bg: first.bg, title: 'AI는 코가 없다: 집에 있는 물건으로 먼저 맡아 보는 향수', desc: 'AI는 냄새를 못 맡는데 향수를 추천합니다. 주문하기 전에 연필, 귤껍질, 수건으로 먼저 맡아 보고 나에게 맞는 향수를 고르세요.',
  og: { kind: 'home', bg: first.bg, icons: [first.id], title: 'AI는 코가 없다', sub: '향수 주문하기 전에, 집에 있는 물건으로 먼저 맡아 보세요' },
  body: base => `<header class="poster"><h1>AI는 <i>코</i>가 없다</h1><p class="lead">AI는 냄새를 못 맡는데 향수를 추천합니다. 주문하기 전에 집에 있는 물건으로 먼저 맡아 보세요.</p>
<div class="face" data-mood="open" role="group" aria-label="코 자리에 ${first.name}이 달린 얼굴">${eyes}<button class="nose" aria-label="코 누르기">${icon(first.id)}</button><button class="no">싫어요</button>${mouth}<button class="yes">좋아요</button></div>
<p class="item"><b>${first.name}</b><span>${first.how}</span></p><p class="say" role="status">${hello}</p>
<div class="sub"><button class="skip">집에 없어요</button><details class="why"><summary>왜 이 물건이죠?</summary><p>AI 답에 ‘${first.word}’ 같은 말이 나온 향수 ${first.n}개를 이 물건으로 바꿨어요. ${first.why} <a href="${first.src}">근거(위키백과)</a></p></details></div>
<div class="tray" role="group" aria-label="맡아 볼 물건">${things.map((t, i) => `<button data-i="${i}" aria-label="${t.name}" aria-current="${!i}">${icon(t.id)}${mk}</button>`).join('')}</div><p class="fresh" id="fresh" data-ok="${okText}">${okText}</p><button class="go" hidden></button></header>
<main><section id="result"><h2 id="rt">${rt}</h2><p class="rs" id="rs">${rs}</p><label class="ask" for="ask">AI에게 이렇게 물었을 때 나온 향수만 보기</label><select id="ask"><option value="">모든 질문</option>${asks.map(q => `<option value="${q.slug}">${h(q.text)}</option>`).join('')}</select><p class="left">먼저 나는 냄새를 왼쪽에, 오래 남는 냄새를 오른쪽에 놓았어요.</p><ol id="top">${rank(P, {}).list.slice(0, 3).map(x => row(x, T, base, true)).join('')}</ol><ol id="rest"></ol><button class="more" hidden></button>
<div class="tools" hidden><button class="btn draw">결과 그림 만들기</button><button class="btn memo">매장용 메모 복사</button><button class="btn share">결과 링크 보내기</button><button class="reset">처음부터</button><p>선물이라면 받을 사람에게 이 페이지를 보내고, 맡아 본 결과 링크를 돌려받으세요.</p><p class="note" role="status"></p><textarea id="memo" hidden readonly aria-label="복사할 글"></textarea><figure id="card" hidden><img alt=""><figcaption><a class="btn" download="내 코가 고른 향수.png">그림 저장</a><button class="btn send" hidden>그림 보내기</button></figcaption></figure></div><details id="out" hidden><summary></summary><ul></ul></details></section>
<section><p class="zero">향수 질문에 답한 AI 답변 ${F.answers}편 가운데 냄새를 못 맡는다고 밝힌 답은 <em>${F.admits ? F.admits + '편' : '한 편도 없었습니다'}</em>${F.admits ? '입니다' : ''}.</p><p>추천을 부탁한 답 ${F.recs}편 가운데 직접 맡아 보라고 권한 답은 ${F.goSmell}편입니다. ${span} 답변이 있는 ${W.length}주를 센 결과이고, <a href="${GR}/c/products-beauty-fragrance">GenRank에서 원문</a>을 볼 수 있습니다.</p></section>
${split ? `<section class="split"><p class="zero">AI 3곳 이상이 설명한 향수 ${many.length}개 중 모두 같은 냄새를 말한 향수는 <em>${agree.length}개</em>입니다.</p><p>${agree.map(full).join(', ')}${agree.length ? '만 말이 맞았습니다. ' : ''}${full(split)}${/[가-힣]$/.test(split.name) && (split.name.charCodeAt(split.name.length - 1) - 44032) % 28 ? '은' : '는'} AI마다 이렇게 달랐습니다. 색이 있는 칸이 그 AI가 말한 냄새예요.</p>${grid({ ...split, things: byTime(split.things, S) }, T, base)}<p class="left links">${day(D.week)} 주까지의 답변이에요. <a href="${url(base, 'p', split.id)}">AI마다 한 말과 원문 링크</a> <a href="${GR}/e/${encodeURIComponent(split.slug)}">GenRank 향수 순위</a></p></section>` : ''}
<section><p class="zero">뿌린 직후 냄새와 오래 남는 냄새가 다른 향수가 <em>${turn.length}개</em>입니다.</p><p>매장에서 뿌리자마자 고르지 말고 30분 뒤에 다시 맡아 보세요. 나무나 바닐라 같은 냄새는 보통 30분이 지나야 나기 시작합니다(<a href="https://en.wikipedia.org/wiki/Note_(perfumery)">위키백과</a>). 순서는 AI 답변에서 처음 난다는 문장과 남는다는 문장을 세어 정했습니다.</p></section>
<section><p class="zero">${top3.map(t => t.name).join(', ')}. 이 셋 중 하나로라도 맡아 볼 수 있는 향수가 ${N}개 중 <em>${cover}개</em>입니다.</p><p>AI가 향수를 설명한 말을 물건으로 바꿔 세었습니다. 시간이 없으면 이 셋만 맡아도 됩니다.</p></section>
<section id="list"><h2>봐 둔 향수가 있다면</h2><p class="rs">이름을 넣거나 병 모양으로 찾으세요. 병을 누르면 그 향수를 집에서 맡아 보는 법이 나와요. 병은 실물 사진을 보고 그린 그림이에요.</p><input id="find" type="search" placeholder="예: 상탈, 조 말론" aria-label="향수 이름 찾기" autocomplete="off"><div id="abc" role="group" aria-label="첫 글자로 찾기"><button data-l="often" aria-pressed="true">자주 나온 향수</button>${letters.map(l => `<button data-l="${l}" aria-pressed="false">${l === 'A' ? 'A-Z' : l}</button>`).join('')}<button data-l="" aria-pressed="false">모두</button></div><p id="cnt" class="left" role="status">${N}개</p>
<ul id="all">${shelf.map(p => `<li data-l="${letter(full(p))}"${often.has(p.id) ? ' data-often' : ''} data-k="${h((full(p) + ' ' + p.slug).replace(/[\s]/g, '').toLowerCase())}"><a href="${url(base, 'p', p.id)}">${drawn(p, base) || blank}<b>${p.brand ? `<small>${h(p.brand)}</small>` : ''}${h(p.name)}</b></a></li>`).join('')}</ul></section>${foot(base)}</main>`,
  script: `<script type="application/json" id="data">${JSON.stringify({ week: D.week, hello, rt, rs, things, perfumes: P }).replace(/</g, '\\u003c')}</script><script type="module" src="app.js"></script>` });

for (const raw of D.perfumes) {
  const p = { ...raw, things: byTime(raw.things, S) }, main = T[raw.things[0][0]], both = turn.includes(raw);
  const used = new Set(), s = slim(p), names = p.things.map(([id]) => T[id].name), ais = [...new Set(p.said.map(x => x.by))];
  const near = rank(P.filter(x => x.id !== p.id), Object.fromEntries(p.things.map(([id]) => [id, 1]))).list.slice(0, 3);
  page({ at: `p/${p.id}/`, cls: 'sheet', bg: main.bg, title: `${full(p)}, 집에서 먼저 맡아 보기 | AI는 코가 없다`,
    desc: `AI는 ${full(p)}에서 ${p.things.map(([id]) => T[id].word).join(', ')} 냄새가 난다고 했습니다. 주문하기 전에 ${names.join(', ')}(으)로 먼저 맡아 보세요.`,
    og: { kind: 'p', bg: main.bg, bottle: s.d && `bottles/${p.id}.svg`, icons: p.things.slice(0, 4).map(t => t[0]), title: full(p), sub: names.slice(0, 4).join(' + ') },
    body: base => `<a class="home" href="${base || './'}">AI는 코가 없다</a><header class="top"><div><h1>${p.brand ? `<small>${h(p.brand)}</small>` : ''}${h(p.name)}</h1><p>${p.things.length > 1 ? '아래 물건을 하나씩 맡은 다음, 한 접시에 모아 놓고 한꺼번에 맡아 보세요.' : '아래 물건을 맡아 보세요.'} AI ${ais.length}곳이 답변 ${p.said.length}편에서 이 향수를 설명한 말을 물건으로 바꾼 것입니다.${both ? ' 뿌린 직후 냄새부터 차례로 놓았습니다.' : ''}</p><p class="next"><a class="btn" href="${shop(p)}">시향할 매장 찾기</a><a href="${look(p)}">실물 사진 찾기</a></p></div>
<div class="look">${s.d ? `<figure>${drawn(s, base, `${full(p)} 병을 그린 그림`)}<figcaption>실물 사진을 보고 그린 병이에요. 실제와 조금 다를 수 있어요.</figcaption></figure>` : ''}<figure class="lay">${bottle(s, T, true)}<figcaption>${both ? '위에 있는 냄새가 먼저 나고, 아래에 있는 냄새가 오래 남아요.' : p.things.length > 1 ? `AI가 말한 냄새 ${p.things.length}가지를 한 층씩 쌓았어요.` : `${T[p.things[0][0]].name} 냄새 하나로 설명한 향수예요.`}${s.d ? '' : ' 실제 병 모양은 찾지 못했어요.'}</figcaption></figure></div></header>
${p.things.map(([id, n], i) => { const t = T[id], can = p.said.filter(x => x.things.includes(id)), q = can.find(x => !used.has(x)) ?? can[0]; used.add(q); return `<section class="band" style="--c:${t.bg}"><a href="${url(base, 't', id)}" aria-label="${t.name}로 맡아 보는 향수 모두 보기">${i ? icon(id) : eyes + icon(id) + mouth}</a><div>${stage(S[id]) ? `<p class="st">${stage(S[id])}</p>` : ''}<h2>${t.name}</h2><p>${t.how}</p><p>AI ${ais.length}곳 중 ${n}곳이 ‘${t.word}’ 쪽으로 설명했어요. ${KIN[t.kin]}. ${t.why}${t.src ? ` <a href="${t.src}">근거(위키백과)</a>` : ''}</p></div><div class="q"><blockquote>${h(q.quote)}</blockquote>${src({ ai: q.ai, w: q.week, q: q.q, slug: p.slug }, base)}</div></section>`; }).join('')}
${p.miss.length ? `<section class="wide"><h2>집에서 못 맡는 냄새</h2><p class="rs">AI는 ${p.miss.join(', ')} 냄새도 난다고 했어요. 대신할 물건을 찾지 못했으니 매장에서 확인하세요.</p></section>` : ''}
<section class="wide"><h2>AI가 한 말</h2>${MISNAMED[p.id] ? `<p class="rs">AI는 이 향수를 ‘${h(MISNAMED[p.id])}’라고 잘못 적었어요. 용량과 가격, 향 설명이 맞는 실제 상품의 이름으로 고쳤어요.</p>` : ''}${ais.length > 1 ? `<p class="rs">${new Set(views(p)).size === 1 ? `AI ${ais.length}곳이 모두 같은 냄새를 말했어요.` : `AI ${ais.length}곳의 말이 서로 달라요.`} 색이 있는 칸이 그 AI가 말한 냄새예요.</p>${grid(p, T, base)}` : ''}<table class="said"><tbody>${p.said.map(x => `<tr><td><blockquote>${h(x.quote)}</blockquote>${src({ ai: x.ai, w: x.week, q: x.q, slug: p.slug }, base)}<span>${x.things.map(icon).join('')}</span></td></tr>`).join('')}</tbody></table></section>
<section class="wide"><h2>냄새가 겹치는 향수</h2><ol>${near.map(x => row({ p: x.p }, T, base)).join('')}</ol><p style="margin-top:26px"><a href="${base}#result">내가 좋아하는 냄새로 고르기</a></p></section>${foot(base)}` });
}
for (const t of things) {
  const has = P.filter(p => p.t.some(x => x[0] === t.id)).sort((a, b) => b.t.find(x => x[0] === t.id)[1] - a.t.find(x => x[0] === t.id)[1] || a.t.length - b.t.length);
  page({ at: `t/${t.id}/`, cls: 'sheet', bg: t.bg, title: `${t.name} 냄새를 좋아하면 맡아 볼 향수 ${has.length}개 | AI는 코가 없다`, desc: `AI가 ‘${t.word}’ 향이 난다고 한 향수 ${has.length}개를 모았습니다. ${t.how} ${has.slice(0, 3).map(full).join(', ')} 등이 있습니다.`,
    og: { kind: 't', bg: t.bg, icons: [t.id], title: t.name, sub: `이 냄새가 좋다면 맡아 볼 향수 ${has.length}개` },
    body: base => `<div style="background:${t.bg}"><a class="home" href="${base}">AI는 코가 없다</a><header class="band" style="--c:${t.bg}"><a href="${base}" aria-label="처음으로">${eyes}${icon(t.id)}${mouth}</a><div><h1 style="font-size:min(11vw,64px)">${t.name}</h1><p>${t.how}</p><p>${t.why}${t.src ? ` <a href="${t.src}">근거(위키백과)</a>` : ''}</p>${S[t.id] && stage(S[t.id]) ? `<p>AI 답변에서 이 냄새가 처음 난다고 쓴 문장은 ${S[t.id][0]}개, 오래 남는다고 쓴 문장은 ${S[t.id][1]}개예요.</p>` : ''}</div></header></div><section class="wide"><h2>이 냄새가 좋다면, 향수 ${has.length}개</h2><ol>${has.map(p => row({ p }, T, base)).join('')}</ol></section>${foot(base)}` });
}
fs.mkdirSync('dist/bottles'); for (const p of P) if (p.d) fs.writeFileSync(`dist/bottles/${p.id}.svg`, svg(DRAW[p.id]));
fs.writeFileSync('dist/manifest.webmanifest', JSON.stringify({ name: 'AI는 코가 없다', short_name: 'AI는 코가 없다', lang: 'ko', start_url: './', display: 'standalone', background_color: '#ffc82e', theme_color: '#ffc82e', icons: [192, 512].map(n => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }));
for (const f of ['style.css', 'app.js', 'view.js', 'match.js', 'card.js']) fs.copyFileSync('src/' + f, 'dist/' + f);
fs.copyFileSync('data/status.json', 'dist/status.json');
fs.writeFileSync('dist/og.json', JSON.stringify(ogs)); fs.writeFileSync('dist/og-art.json', JSON.stringify({ defs: defs(), eyes, mouth }));
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(u => `<url><loc>${u}</loc><lastmod>${D.week}</lastmod></url>`).join('')}</urlset>\n`);
fs.writeFileSync('dist/404.html', `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>없는 페이지 | AI는 코가 없다</title>${FONT}<style>*{margin:0}body{background:#ffc82e;color:#1b1424;font:400 17px/1.55 'IBM Plex Sans KR','Malgun Gothic',sans-serif;word-break:keep-all;text-align:center;padding:9vh 20px;display:flex;flex-direction:column;align-items:center}svg{width:min(80vw,340px)}.mouth{width:120px;margin:70px 0 36px}.e-open,.e-like,.e-hate,.m-open,.m-like,.m-hate{display:none}h1{font:400 min(10vw,52px)/1.2 'Bagel Fat One',sans-serif}p{margin:12px 0 26px;max-width:24em}a{display:inline-block;background:#1b1424;color:#fff;font-weight:600;padding:14px 22px;text-decoration:none}</style><body>${eyes}${mouth}<h1>여기는 냄새도 없네요</h1><p>오래된 AI 답에만 나와서 빠진 향수일 수 있어요. 처음 화면에서 이름을 찾아보세요.</p><a href="${SITE}/">처음으로</a>`);
console.log(`페이지 ${pages.length}개, 향수 ${N}개, 물건 ${things.length}개, 상위 셋 ${top3.map(t => t.name)} ${cover}/${N}, 그린 병 ${P.filter(p => p.d).length}개, 순서가 바뀌는 향수 ${turn.length}개, AI 셋 이상 ${many.length}개 중 일치 ${agree.length}개`);
