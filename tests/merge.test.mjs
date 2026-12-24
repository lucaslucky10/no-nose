// 새 주의 답을 지난 주에 더하는 규칙 검사
import test from 'node:test'; import assert from 'node:assert/strict'; import { merge } from '../src/extract.mjs'; import { NAMES, WRONG } from '../src/names.mjs';
const say = (week, model, q, ...things) => ({ week, model, ai: model, q, ask: q, quote: `${week} ${model}`, things, miss: [] });
const perfume = (id, ...said) => ({ id, brand: '', name: id, slug: id, said, things: [], miss: [] });
const one = (week, answers, ...perfumes) => ({ perfumes, weekly: { [week]: { facts: { answers }, stages: { pencil: [1, 2] } } }, questions: [{ slug: 'q1', text: 'q1' }] });
const get = (r, id) => r.perfumes.find(p => p.id === id);

test('같은 AI가 같은 질문에 다시 답하면 새 답만 남는다', () => {
  const r = merge(one('2026-12-20', 3, perfume('a', say('2026-12-20', 'openai/new', 'q1', 'pencil'))), one('2026-12-13', 5, perfume('a', say('2026-12-13', 'openai/old', 'q1', 'peel'), say('2026-12-13', 'google/x', 'q1', 'peel'))), '2026-12-20');
  assert.deepEqual(get(r, 'a').said.map(s => s.model), ['openai/new', 'google/x']); assert.deepEqual(Object.fromEntries(get(r, 'a').things), { pencil: 1, peel: 1 });
});
test('새 주에 안 나온 향수도 남고, 센 숫자는 주마다 더한다', () => {
  const r = merge(one('2026-12-20', 3, perfume('a', say('2026-12-20', 'openai/x', 'q1', 'pencil'))), one('2026-12-13', 5, perfume('b', say('2026-12-13', 'openai/x', 'q1', 'peel'))), '2026-12-20');
  assert.deepEqual(r.perfumes.map(p => p.id).sort(), ['a', 'b']); assert.equal(r.facts.answers, 8); assert.deepEqual(r.stages.pencil, [2, 4]);
});
test('같은 주를 두 번 더해도 숫자가 늘지 않는다', () => {
  const now = one('2026-12-20', 3, perfume('a', say('2026-12-20', 'openai/x', 'q1', 'pencil'))), r = merge(now, merge(now, one('2026-12-13', 5), '2026-12-20'), '2026-12-20');
  assert.equal(r.facts.answers, 8); assert.equal(get(r, 'a').said.length, 1);
});
test('26주가 지난 답은 빠지고, 남은 답이 없는 향수도 빠진다', () => {
  const r = merge(one('2026-12-20', 3, perfume('a', say('2026-12-20', 'openai/x', 'q1', 'pencil'))), one('2026-06-21', 5, perfume('b', say('2026-06-21', 'openai/x', 'q1', 'peel'))), '2026-12-20');
  assert.deepEqual(r.perfumes.map(p => p.id), ['a']); assert.equal(r.facts.answers, 3);
});
test('이름 사전에 같은 번호가 없고, 뺀 문장은 사전에 있는 향수를 가리킨다', () => {
  const ids = NAMES.map(n => n[0]); assert.equal(new Set(ids).size, ids.length); for (const [id, part] of WRONG) { assert.ok(ids.includes(id), id); assert.ok(part.length > 2, id); }
});
