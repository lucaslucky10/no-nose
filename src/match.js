// 고른 냄새로 향수를 줄 세우는 규칙. 화면에 적은 설명과 똑같이 움직인다.
// 1) 싫은 냄새가 하나라도 든 향수는 뺀다  2) 좋아한 물건이 많이 겹치는 순  3) 안 맡아 본 물건이 적은 순  4) 더 많이 언급된 순
export function rank(perfumes, picks) {
  const like = id => picks[id] === 1, hate = id => picks[id] === -1, anyLike = Object.values(picks).includes(1);
  const list = [], dropped = [];
  for (const p of perfumes) {
    const ids = p.t.map(t => t[0]), bad = ids.filter(hate);
    if (bad.length) { dropped.push({ p, bad }); continue; }
    const hit = ids.filter(like);
    if (!anyLike || hit.length) list.push({ p, hit, rest: ids.length - hit.length });
  }
  list.sort((a, b) => b.hit.length - a.hit.length || (anyLike ? a.rest - b.rest : 0) || b.p.c - a.p.c || b.p.t.length - a.p.t.length);
  return { list, dropped };
}
// 다음에 맡을 물건: 1) 지금 맨 앞에 있는 향수들을 가장 반에 가깝게 가르는 것  2) 더 가를 것이 없으면 맨 위 세 향수에 든, 아직 안 맡은 것  3) 그것도 없으면 끝('')
export function nextThing(perfumes, picks, ids) {
  const { list } = rank(perfumes, picks), open = ids.filter(id => !(id in picks)), has = (x, id) => x.p.t.some(t => t[0] === id);
  const most = list[0]?.hit?.length ?? 0, lead = list.filter(x => (x.hit?.length ?? 0) === most), top = list.slice(0, 3);
  const best = f => open.reduce((a, id) => { const n = f(id); return n > a[1] ? [id, n] : a; }, ['', 0])[0];
  return best(id => { const k = lead.filter(x => has(x, id)).length; return Math.min(k, lead.length - k); }) || best(id => top.filter(x => has(x, id)).length);
}
export const encode = picks => ['y', 'n'].map((k, i) => k + '=' + Object.keys(picks).filter(id => picks[id] === (i ? -1 : 1)).join('.')).join('&');
export function decode(hash, known) {
  const q = new URLSearchParams(hash.replace(/^#/, '')), out = {};
  for (const [k, v] of [['y', 1], ['n', -1]]) for (const id of (q.get(k) ?? '').split('.')) if (known.includes(id)) out[id] = v;
  return out;
}
