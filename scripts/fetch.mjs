// GenRank에서 새 주의 향수 답변을 받는다. node --env-file=.env scripts/fetch.mjs [--force]
// 키는 GENRANK_API_KEY 환경변수로만 받고 어디에도 적지 않는다. 실패하면 예전 데이터를 그대로 두고 이유를 status.json에 남긴다.
import fs from 'node:fs';
const BASE = process.env.GENRANK_BASE ?? 'https://www.genrank.com/api/v2', DIR = process.env.DATA_DIR ?? 'data', CAT = 'products-beauty-fragrance';
const GAP = +(process.env.GENRANK_GAP ?? 2200), WAIT = +(process.env.GENRANK_TIMEOUT ?? 40000), KEY = process.env.GENRANK_API_KEY;
const wait = ms => new Promise(r => setTimeout(r, ms)), read = f => { try { return JSON.parse(fs.readFileSync(`${DIR}/${f}`, 'utf8')); } catch { return null; } };
const status = o => fs.writeFileSync(`${DIR}/status.json`, JSON.stringify({ ...o, checkedAt: new Date().toISOString().slice(0, 10) }));
class Fail extends Error { constructor(kind, detail) { super(detail); this.kind = kind; } }
const SAY = {
  key: 'GenRank 인증에 문제가 생겨 새 답을 받지 못했어요.', limit: 'GenRank 요청 한도를 다 써서 새 답을 받지 못했어요.',
  down: 'GenRank가 응답하지 않아 새 답을 받지 못했어요.', empty: '새로 받은 향수 답이 비어 있어 바꾸지 않았어요.', odd: '새 답을 읽지 못했어요.',
};
async function get(path, tries = 3) {
  for (let i = 1; ; i++) {
    let r;
    try { r = await fetch(BASE + path, { headers: { Authorization: `Bearer ${KEY}`, Accept: 'application/json' }, signal: AbortSignal.timeout(WAIT) }); }
    catch (e) { if (i < tries) { await wait(GAP * i); continue; } throw new Fail('down', e.name); }
    if (r.ok) { try { return await r.json(); } catch { throw new Fail('odd', 'JSON이 아님'); } }
    if (r.status === 401 || r.status === 403) throw new Fail('key', r.status);
    if (i >= tries || ![429, 500, 502, 503, 504].includes(r.status)) throw new Fail(r.status === 429 ? 'limit' : r.status >= 500 ? 'down' : 'odd', r.status);
    await wait(Math.min((+r.headers.get('retry-after') || 0) * 1000, 60000) || GAP * i);
  }
}
try {
  if (!KEY) throw new Fail('key', 'GENRANK_API_KEY가 없음');
  const done = (await get('/runs?language=ko')).runs?.find(r => r.status === 'completed'), have = read('perfumes.json')?.week;
  if (!done) throw new Fail('empty', '끝난 측정이 없음');
  if (have && done.week_start <= have && !process.argv.includes('--force')) { status({ ok: true, week: have }); console.log(`이미 최신입니다(${have} 주). 요청 1번.`); process.exit(0); }
  await wait(GAP); const slugs = (await get(`/categories/${CAT}/questions?language=ko&limit=50`)).questions?.filter(q => q.status === 'active').map(q => q.slug) ?? [];
  if (!slugs.length) throw new Fail('empty', '질문이 없음');
  await wait(GAP); const res = await get(`/questions/results?language=ko&slugs=${slugs.join(',')}`), n = res.results?.reduce((a, r) => a + (r.responses?.length ?? 0), 0);
  if (!n) throw new Fail('empty', '답변이 없음');
  fs.writeFileSync(`${DIR}/raw_results.json`, JSON.stringify(res)); status({ ok: true, week: done.week_start }); console.log(`${done.week_start} 주: 질문 ${slugs.length}개, 답변 ${n}편`);
} catch (e) {
  const kind = e.kind ?? 'odd'; status({ ok: false, kind, message: SAY[kind] }); console.error(`받지 못함(${kind}): ${e.message}. 예전 데이터를 그대로 씁니다.`);
}
