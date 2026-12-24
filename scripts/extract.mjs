// data/raw_results.json(답변 원문, 공개하지 않음) → data/perfumes.json(화면에 쓰는 것)
import fs from 'node:fs'; import { extract, merge } from '../src/extract.mjs';
const DIR = process.env.DATA_DIR ?? 'data', f = n => `${DIR}/${n}`;
if (!fs.existsSync(f('raw_results.json'))) { console.log('새로 받은 원문이 없어 그대로 둡니다.'); process.exit(0); }
const raw = JSON.parse(fs.readFileSync(f('raw_results.json'), 'utf8')), r = extract(raw), old = fs.existsSync(f('perfumes.json')) ? JSON.parse(fs.readFileSync(f('perfumes.json'), 'utf8')) : null;
const week = raw.results.flatMap(x => x.responses.map(a => a.week_start)).filter(Boolean).sort().at(-1);
if (r.perfumes.length < Math.max(10, (old?.now ?? old?.perfumes.length ?? 0) / 2)) {
  fs.writeFileSync(f('status.json'), JSON.stringify({ ok: false, kind: 'odd', message: '새 답에서 향수를 제대로 읽지 못했어요.', checkedAt: new Date().toISOString().slice(0, 10) }));
  console.error(`향수가 ${r.perfumes.length}개뿐이라 바꾸지 않습니다.`); process.exit(0);
}
// 받아 둔 지난 주(data/past, scripts/past.mjs)가 있으면 오래된 주부터, 없으면 지금 데이터에 새 주를 더한다
const past = fs.existsSync(f('past')) ? fs.readdirSync(f('past')).sort().map(n => JSON.parse(fs.readFileSync(f('past/' + n), 'utf8'))).filter(p => p.week < week && p.results.length) : [];
let sum = past.length ? null : old?.weekly ? old : null;
for (const x of [...past.map(extract), r]) sum = sum ? merge(x, sum, week) : x;
fs.writeFileSync(f('perfumes.json'), JSON.stringify({ week, now: r.perfumes.length, ...sum }, null, 1)); console.log(`${week} 주까지 ${Object.keys(sum.weekly).length}주, 향수 ${sum.perfumes.length}개(이번 주 ${r.perfumes.length}개)`, sum.facts);
