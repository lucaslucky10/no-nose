// 빌드(첫 HTML)와 브라우저가 같이 쓰는 그리기 함수
export const GR = 'https://www.genrank.com/ko-kr';
export const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const day = w => { const [, m, d] = w.split('-'); return `${+m}월 ${+d}일`; };
export const icon = id => `<svg viewBox="0 0 216 208" aria-hidden="true"><use href="#i-${id}"/></svg>`;
export const url = (base, kind, id) => `${base}${kind}/${encodeURIComponent(id)}/`;
export const full = p => [p.brand, p.name].filter(Boolean).join(' ');
// 향수병: 위층은 먼저 날아가는 냄새, 아래층은 오래 남는 냄새. 층의 색과 그림은 그 향수의 물건에서 온다.
export function bottle(p, T, big) {
  const n = p.t.length, H = 186 / n, K = 'fill="none" stroke="#1b1424" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
  const wave = y => `<path d="M30 ${y}q17.5 -9 35 0t35 0t35 0t35 0"/>`;
  return `<svg class="bottle" viewBox="-8 -2 216 266" role="img" aria-label="${p.t.map(([id]) => T[id].name).join(', ')} 순서로 층을 쌓은 향수병"><g transform="translate(-6 5)"><path d="M70 6h60v40H70z" fill="#fff"/><path d="M86 46h28v18H86z" fill="#d9d5de"/>${p.t.map(([id], i) => `<path d="M30 ${64 + H * i}h140v${H}H30z" fill="${T[id].bg}"/>`).join('')}</g><g ${K}><path d="M70 6h60v40H70zM86 46v18M114 46v18"/>${p.t.slice(1).map((_, i) => wave(64 + H * (i + 1))).join('')}<path d="M44 64h112q14 0 14 14v158q0 14-14 14H44q-14 0-14-14V78q0-14 14-14z"/></g>${big ? p.t.map(([id], i) => { const s = Math.min(H - 12, 84); return `<use href="#i-${id}" x="${100 - s / 2}" y="${64 + H * i + (H - s) / 2}" width="${s}" height="${s}"/>`; }).join('') : ''}</svg>`;
}
export const photo = (p, base, cls = '') => p.f ? `<img class="photo ${cls}" src="${base}photos/${p.f.file}" width="${p.f.w}" height="${p.f.h}" alt="${h(full(p))} 실물 사진" loading="lazy">` : '';
export const credit = p => p.f ? `<span class="by">사진 <a href="${h(p.f.page)}">${h(p.f.by)}</a>(잘라 씀), <a href="${h(p.f.licUrl)}">${h(p.f.lic)}</a></span>` : '';
// AI마다 어떤 냄새라고 했는지: 줄은 AI, 칸은 물건
export function grid(p, T, base) {
  const ais = [...new Set(p.said.map(s => s.ai))], has = (ai, id) => p.said.some(s => s.ai === ai && s.things.includes(id)), ids = p.things.map(t => t[0]);
  return `<table class="ais"><thead><tr><th scope="col"><span class="vh">AI</span></th>${ids.map(id => `<th scope="col"><a href="${url(base, 't', id)}">${icon(id)}<span>${T[id].name}</span></a></th>`).join('')}</tr></thead><tbody>${ais.map(ai => `<tr><th scope="row">${h(ai)}</th>${ids.map(id => has(ai, id) ? `<td class="on" style="--c:${T[id].bg}"><span class="vh">말함</span></td>` : '<td><span class="vh">말 안 함</span></td>').join('')}</tr>`).join('')}</tbody></table>`;
}
export const shop = p => `https://map.naver.com/p/search/${encodeURIComponent(`${p.brand || p.name} 매장`)}`;
export const look = p => `https://search.naver.com/search.naver?where=image&query=${encodeURIComponent(`${full(p)} 향수`)}`;
export const eq = (p, T, base, state = () => '') => `<div class="eq"><p>${p.t.map(([id], i) => `<b><a class="sq ${state(id)}" style="--c:${T[id].bg}" href="${url(base, 't', id)}">${icon(id)}<span>${T[id].name}</span></a>${i < p.t.length - 1 ? '<i>+</i>' : ''}</b>`).join('')}</p><i>=</i><a class="pic" href="${url(base, 'p', p.id)}" tabindex="-1" aria-hidden="true">${photo(p, base) || bottle(p, T)}</a></div>`;
export const src = (p, base) => `<p class="src"><span>${h(p.ai)}, ${day(p.w)} 주 답변</span><a href="${GR}/q/${p.q}">질문과 답 원문</a><a href="${GR}/e/${encodeURIComponent(p.slug)}">GenRank 향수 순위</a>${credit(p)}</p>`;
export function row({ p, hit = [] }, T, base, big) {
  const left = p.t.filter(([id]) => !hit.includes(id)).map(([id]) => T[id].name);
  return `<li class="${big ? 'big' : 'small'}">${eq(p, T, base, id => hit.length && !hit.includes(id) ? 'todo' : '')}
<h3><a href="${url(base, 'p', p.id)}">${p.brand ? `<small>${h(p.brand)}</small> ` : ''}${h(p.name)}</a></h3>
${big ? `<blockquote>${h(p.s)}</blockquote>` : ''}${hit.length && left.length ? `<p class="left">아직 안 맡아 본 것: ${left.join(', ')}</p>` : ''}${p.m.length && big ? `<p class="left">집에서 대신 맡을 물건을 못 찾은 냄새: ${p.m.join(', ')}</p>` : ''}
${src(p, base)}</li>`;
}
