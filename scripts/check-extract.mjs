import fs from 'node:fs'; import { extract } from '../src/extract.mjs'; import { GOLD } from './gold.mjs';
const { perfumes, facts } = extract(JSON.parse(fs.readFileSync('data/raw_results.json', 'utf8')));
let tp = 0, fp = [], fn = [];
for (const [id, s] of Object.entries(GOLD)) { const g = new Set(s.split(' ')), P = perfumes.find(p => p.id === id), h = new Set((P?.things ?? []).map(t => t[0]));
  for (const x of h) g.has(x) ? tp++ : fp.push([id, x, P.said.find(q => q.things.includes(x)).quote]); for (const x of g) if (!h.has(x)) fn.push(id + ':' + x + (P ? '' : ' (향수 없음)')); }
const prec = tp / (tp + fp.length), rec = tp / (tp + fn.length);
console.log(`향수 ${perfumes.length}개 | 정답지 ${Object.keys(GOLD).length}개 | 맞음 ${tp} | 정밀도 ${(prec * 100).toFixed(1)}% | 재현율 ${(rec * 100).toFixed(1)}%`, facts);
console.log('잘못 붙임\n ', fp.map(f => f.join(' | ')).join('\n  ')); console.log('놓침\n ', fn.join(', '));
if (process.argv.includes('--list')) for (const p of perfumes) console.log(p.id, '|', p.brand, '|', p.name, '|', p.things.map(t => t.join('')).join(' '), '|', p.miss.join(','), '|', p.said.length, '|', p.said[0].quote.slice(0, 80));
if (process.argv.includes('--gate') && (prec < 0.95 || rec < 0.9)) { console.error('기준 미달'); process.exit(1); }
