// data/raw_results.json(답변 원문, 공개하지 않음) → data/perfumes.json(화면에 쓰는 것)
import fs from 'node:fs'; import { extract } from '../src/extract.mjs';
const DIR = process.env.DATA_DIR ?? 'data', f = n => `${DIR}/${n}`;
if (!fs.existsSync(f('raw_results.json'))) { console.log('새로 받은 원문이 없어 그대로 둡니다.'); process.exit(0); }
const raw = JSON.parse(fs.readFileSync(f('raw_results.json'), 'utf8')), r = extract(raw), old = fs.existsSync(f('perfumes.json')) ? JSON.parse(fs.readFileSync(f('perfumes.json'), 'utf8')) : null;
const week = raw.results.flatMap(x => x.responses.map(a => a.week_start)).filter(Boolean).sort().at(-1);
if (r.perfumes.length < Math.max(10, (old?.perfumes.length ?? 0) / 2)) {
  fs.writeFileSync(f('status.json'), JSON.stringify({ ok: false, kind: 'odd', message: '새 답에서 향수를 제대로 읽지 못했어요.', checkedAt: new Date().toISOString().slice(0, 10) }));
  console.error(`향수가 ${r.perfumes.length}개뿐이라 바꾸지 않습니다.`); process.exit(0);
}
fs.writeFileSync(f('perfumes.json'), JSON.stringify({ week, ...r }, null, 1)); console.log(`${week} 주, 향수 ${r.perfumes.length}개`, r.facts);
