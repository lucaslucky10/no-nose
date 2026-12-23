// 지난 주들의 향수 답변을 한 번만 받아 둔다. node --env-file=.env scripts/past.mjs [주 수]
// 받은 원문은 data/past/에만 두고 저장소에 올리지 않는다. 이미 받은 질문은 다시 부르지 않는다.
import fs from 'node:fs';
const BASE = 'https://www.genrank.com/api/v2', CAT = 'products-beauty-fragrance', GAP = 2200, max = +(process.argv[2] ?? 26);
const wait = ms => new Promise(r => setTimeout(r, ms)); let calls = 0, next = 0;
// 요청은 2.2초마다 하나씩 시작한다(한도 분당 30번). 답을 기다리는 동안 다음 요청을 보낸다
const turn = () => { const t = Math.max(Date.now(), next); next = t + GAP; return wait(t - Date.now()); };
async function get(path) {
  for (let i = 1; ; i++) {
    await turn(); calls++;
    const r = await fetch(BASE + path, { headers: { Authorization: `Bearer ${process.env.GENRANK_API_KEY}`, Accept: 'application/json' }, signal: AbortSignal.timeout(40000) });
    if (r.ok) return r.json(); if (r.status === 404 || r.status === 400) return null;
    if (i > 3 || ![429, 500, 502, 503, 504].includes(r.status)) throw new Error(`${r.status} ${path}`);
    await wait(Math.min((+r.headers.get('retry-after') || 5) * 1000, 60000));
  }
}
fs.mkdirSync('data/past', { recursive: true });
const weeks = (await get('/runs?language=ko&weeks=26')).runs.filter(r => r.status === 'completed').map(r => r.week_start).slice(1, max + 1);
const slugs = (await get(`/categories/${CAT}/questions?language=ko&limit=50`)).questions.map(q => q.slug); console.log('주', weeks.join(' '), '질문', slugs.length);
const all = await Promise.all(weeks.map(async w => {
  const f = `data/past/${w}.json`; if (fs.existsSync(f)) return `${w} 이미 받음`;
  const got = await Promise.all(slugs.map(s => get(`/questions/${s}/results?language=ko&week=${w}`))), results = got.map(r => r?.result ?? r).filter(x => x?.responses?.length);
  fs.writeFileSync(f, JSON.stringify({ week: w, results })); return `${w} 질문 ${results.length} 답변 ${results.reduce((a, r) => a + r.responses.length, 0)}`;
}));
console.log(all.join('\n'), '\n요청', calls);
