// 빌드(첫 HTML)와 브라우저가 같이 쓰는 그리기 함수
export const GR = 'https://www.genrank.com/ko-kr';
export const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const day = w => { const [, m, d] = w.split('-'); return `${+m}월 ${+d}일`; };
export const icon = id => `<svg viewBox="0 0 216 208" aria-hidden="true"><use href="#i-${id}"/></svg>`;
export const url = (base, kind, id) => `${base}${kind}/${encodeURIComponent(id)}/`;
export const full = p => [p.brand, p.name].filter(Boolean).join(' ');
// 냄새 층 병: 위층은 먼저 날아가는 냄새, 아래층은 오래 남는 냄새. 색은 유리 안쪽 벽(x 40~160)까지만 채워서 병 밖으로 나가지 않는다.
// big이면 층마다 물건 그림을 넣고 옆에 이름을 적는다. 층이 많으면 병이 길어진다.
export function bottle(p, T, big) {
  const n = p.t.length, H = Math.max(big ? 46 : 0, (big ? 176 : 150) / n), y = i => +(98 + H * i).toFixed(1), end = y(n), B = end + 11, amp = Math.min(6, H / 6);
  const go = `q15 ${-amp} 30 0t30 0 30 0 30 0`, back = `q-15 ${amp} -30 0t-30 0 -30 0 -30 0`, r = Math.min(14, H / 2);
  const layer = i => `M40 ${y(i)}${go}` + (i < n - 1 ? `V${y(i + 1)}${back}z` : `V${end - r}q0 ${r} ${-r} ${r}H${40 + r}q${-r} 0 ${-r} ${-r}z`);
  const body = `M84 60h32q4 9 24 11 30 4 30 34V${B - 20}q0 20-20 20H50q-20 0-20-20V105q0-30 30-34 20-2 24-11z`;
  const pic = i => { const s = Math.min(H - 8, 82); return `<use href="#i-${p.t[i][0]}" x="${100 - s / 2}" y="${(y(i) + (H - s) / 2 + 2).toFixed(1)}" width="${s}" height="${s}"/>`; };
  const tag = i => { const s = T[p.t[i][0]].name, w = s.length > 7 ? s.split(' ') : [s], m = y(i) + H / 2 + 2; return `<path d="M176 ${m}h12"/><text x="196" y="${m + (w.length > 1 ? -4 : 7)}">${w.map((x, k) => `<tspan x="196"${k ? ' dy="22"' : ''}>${x}</tspan>`).join('')}</text>`; };
  const all = f => p.t.map((_, i) => f(i)).join('');
  return `<svg class="bottle" viewBox="${big ? `20 0 306 ${B + 8}` : `0 0 200 ${B + 8}`}" role="img" aria-label="${p.t.map(([id]) => T[id].name).join(', ')} 순서로 층을 쌓은 향수병"><path d="M72 8h56v36H72z" fill="#fff"/><path d="M84 44h32v16H84z" fill="#c9c4d2"/><path d="${body}" fill="#e6eef0"/>${p.t.map(([id], i) => `<path d="${layer(i)}" fill="${T[id].bg}"/>`).join('')}<g fill="none" stroke="#1b1424" stroke-linecap="round" stroke-linejoin="round"><path d="${all(i => `M40 ${y(i)}${go}`)}" stroke-width="4"/><path d="M40 ${y(0)}V${end - r}q0 ${r} ${r} ${r}h${120 - 2 * r}q${r} 0 ${r} ${-r}V${y(0)}" stroke-width="3"/><path d="M86 16v20M100 16v20M114 16v20" stroke-width="4"/><path d="M72 8h56v36H72zM84 44v16M116 44v16M${body.slice(1)}" stroke-width="7"/><path d="M50 ${y(0) + 14}V${Math.min(end - 24, y(0) + 70)}" stroke="#fff" stroke-width="5"/>${big ? `<g stroke-width="3" class="tags">${all(tag)}</g>` : ''}</g>${big ? all(pic) : ''}</svg>`;
}
// 실물을 보고 그린 병(src/bottles). 모양을 모르는 향수는 빈 글을 돌려주고, 부르는 쪽에서 냄새 층 병을 대신 쓴다.
export const drawn = (p, base, alt = '') => p.d ? `<img class="drawn" src="${base}bottles/${encodeURIComponent(p.id)}.svg" width="200" height="260" alt="${h(alt)}" loading="lazy">` : '';
// 선반에서 모양을 모르는 향수 자리: 진짜 병처럼 보이지 않게 점선으로 비워 둔다
export const blank = '<svg class="drawn" viewBox="0 0 200 260" aria-hidden="true"><path d="M80 34h40v34H80zM58 72h84q12 0 12 12v152q0 12-12 12H58q-12 0-12-12V84q0-12 12-12z" fill="none" stroke="#1b1424" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"/><path d="M84 146q0-18 17-18 17 0 17 16 0 11-10 16-7 4-7 14" fill="none" stroke="#1b1424" stroke-width="7" stroke-linecap="round"/><circle cx="101" cy="190" r="5.5" fill="#1b1424"/></svg>';
// AI마다 어떤 냄새라고 했는지: 줄은 AI, 칸은 물건
export function grid(p, T, base) {
  const ais = [...new Set(p.said.map(s => s.by))], has = (ai, id) => p.said.some(s => s.by === ai && s.things.includes(id)), ids = p.things.map(t => t[0]);
  // 냄새가 여섯 가지부터는 칸이 좁아지므로 물건마다 한 줄로 적는다
  if (ids.length > 5) return `<table class="ais by"><tbody>${ids.map(id => [id, ais.filter(ai => has(ai, id))]).sort((a, b) => b[1].length - a[1].length).map(([id, who]) => { return `<tr><th scope="row"><a href="${url(base, 't', id)}" style="--c:${T[id].bg}">${icon(id)}<span>${T[id].name}</span></a></th><td><b>${who.length === ais.length ? '모두' : who.length + '곳'}</b> ${who.map(h).join(', ')}</td></tr>`; }).join('')}</tbody></table>`;
  return `<table class="ais"><thead><tr><th scope="col"><span class="vh">AI</span></th>${ids.map(id => `<th scope="col"><a href="${url(base, 't', id)}">${icon(id)}<span>${T[id].name}</span></a></th>`).join('')}</tr></thead><tbody>${ais.map(ai => `<tr><th scope="row">${h(ai)}</th>${ids.map(id => has(ai, id) ? `<td class="on" style="--c:${T[id].bg}"><span class="vh">말함</span></td>` : '<td><span class="vh">말 안 함</span></td>').join('')}</tr>`).join('')}</tbody></table>`;
}
export const shop = p => `https://map.naver.com/p/search/${encodeURIComponent(`${p.brand || p.name} 매장`)}`;
export const look = p => `https://search.naver.com/search.naver?where=image&query=${encodeURIComponent(`${full(p)} 향수`)}`;
// 물건 여러 개 = 향수. 다섯 개가 넘으면 이미 맡은 것, 여러 AI가 말한 것부터 네 개만 보이고 나머지는 수로 적는다
export function eq(p, T, base, state = () => '') {
  const some = p.t.length > 5 ? [...p.t].sort((a, b) => !!state(a[0]) - !!state(b[0]) || b[1] - a[1]).slice(0, 4) : p.t, t = p.t.filter(x => some.includes(x)), rest = p.t.length - t.length;
  return `<div class="eq"><p>${t.map(([id], i) => `<b><a class="sq ${state(id)}" style="--c:${T[id].bg}" href="${url(base, 't', id)}">${icon(id)}<span>${T[id].name}</span></a>${i < t.length - 1 ? '<i>+</i>' : ''}</b>`).join('')}${rest ? `<b class="etc">외 ${rest}가지</b>` : ''}</p><i>=</i><a class="pic" href="${url(base, 'p', p.id)}" tabindex="-1" aria-hidden="true">${drawn(p, base) || bottle(p, T)}</a></div>`;
}
export const src = (p, base) => `<p class="src"><span>${h(p.ai)}, ${day(p.w)} 주 답변</span><a href="${GR}/q/${p.q}">질문과 답 원문</a><a href="${GR}/e/${encodeURIComponent(p.slug)}">GenRank 향수 순위</a></p>`;
export function row({ p, hit = [] }, T, base, big) {
  const left = p.t.filter(([id]) => !hit.includes(id)).map(([id]) => T[id].name);
  return `<li class="${big ? 'big' : 'small'}">${eq(p, T, base, id => hit.length && !hit.includes(id) ? 'todo' : '')}
<h3><a href="${url(base, 'p', p.id)}">${p.brand ? `<small>${h(p.brand)}</small> ` : ''}${h(p.name)}</a></h3>
${big ? `<blockquote>${h(p.s)}</blockquote>` : ''}${hit.length && left.length ? `<p class="left">아직 안 맡아 본 것: ${left.join(', ')}</p>` : ''}${p.m.length && big ? `<p class="left">집에서 대신 맡을 물건을 못 찾은 냄새: ${p.m.join(', ')}</p>` : ''}
${src(p, base)}</li>`;
}
