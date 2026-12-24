// 만든 페이지 검사: 제목, 설명, 미리 보기 그림, 주소, 출처 링크, 측정 주, 키 노출, 말투
import fs from 'node:fs'; import path from 'node:path'; import test from 'node:test'; import assert from 'node:assert/strict'; import { rank, nextThing, encode, decode } from '../src/match.js'; import { NAMES, MISNAMED } from '../src/names.mjs';
const files = fs.globSync('dist/**/index.html'), P = files.map(f => ({ f, s: fs.readFileSync(f, 'utf8') })), one = (s, re) => s.match(re)?.[1];
const body = s => s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
test('페이지마다 제목과 설명이 다르고 그림이 있다', () => {
  for (const re of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/, /rel="canonical" href="(.*?)"/, /og:image" content="(.*?)"/]) assert.equal(new Set(P.map(p => one(p.s, re))).size, P.length, String(re));
  for (const p of P) assert.ok(fs.existsSync('dist/og/' + one(p.s, /og:image" content="[^"]*\/og\/(.*?)"/)), p.f);
});
test('안쪽 링크가 모두 있는 파일을 가리킨다', () => { for (const p of P) for (const [, u] of p.s.matchAll(/(?:href|src)="([^":#]+)(?:#[^"]*)?"/g)) { const t = path.join(path.dirname(p.f), decodeURIComponent(u)); assert.ok(fs.existsSync(t.endsWith(path.sep) || u.endsWith('/') ? path.join(t, 'index.html') : t), `${p.f} → ${u}`); } });
test('향수마다 GenRank 질문, 순위 링크와 측정 주가 같이 있다', () => { for (const p of P) { const n = (p.s.match(/class="src"/g) ?? []).length; assert.ok(n > 0, p.f); assert.equal((p.s.match(/<p class="src"><span>[^<]+, \d+월 \d+일 주 답변<\/span><a href="https:\/\/www\.genrank\.com\/ko-kr\/q\/[^"]+">[^<]+<\/a><a href="https:\/\/www\.genrank\.com\/ko-kr\/e\/[^"]+">/g) ?? []).length, n, p.f); } });
test('첫 HTML에 결과와 향수 전부가 들어 있다', () => { const s = fs.readFileSync('dist/index.html', 'utf8'), n = JSON.parse(fs.readFileSync('data/perfumes.json', 'utf8')).perfumes.length; assert.equal((s.match(/<li class="big">/g) ?? []).length, 3); assert.equal((s.match(/<li [^>]*data-k=/g) ?? []).length, n); });
test('그린 병이 모두 제대로 된 그림이고, 모양을 모르는 향수는 모른다고 적는다', async () => {
  const PS = JSON.parse(fs.readFileSync('data/perfumes.json', 'utf8')).perfumes, home = fs.readFileSync('dist/index.html', 'utf8'), seen = new Map(); let n = 0;
  for (const f of fs.readdirSync('src/bottles').filter(f => f !== 'kit.mjs')) for (const id of Object.keys((await import('../src/bottles/' + f)).default)) { assert.ok(!seen.has(id), `${id}: ${f}, ${seen.get(id)}`); seen.set(id, f); }
  for (const p of PS) { const f = `dist/bottles/${p.id}.svg`, page = fs.readFileSync(`dist/p/${p.id}/index.html`, 'utf8'); if (!fs.existsSync(f)) { assert.match(page, /실제 병 모양은 찾지 못했어요/, p.id); continue; }
    const s = fs.readFileSync(f, 'utf8'); n++; assert.doesNotMatch(s, /\bNaN\b|undefined|gradient|filter|<image|<script|opacity|href/i, p.id); assert.ok(s.length < 9000, `${p.id} ${s.length}`); assert.match(page, /class="drawn"[^>]*alt="[^"]+ 병을 그린 그림"/, p.id); assert.match(page, /실물 사진을 보고 그린 병이에요/, p.id); assert.ok(home.includes(`bottles/${encodeURIComponent(p.id)}.svg`), p.id); }
  assert.equal(n, seen.size - [...seen.keys()].filter(id => !PS.some(p => p.id === id)).length); assert.ok(n > 0);
});
test('AI가 이름을 잘못 적은 향수는 원래 적힌 이름을 밝힌다', () => { for (const [id, was] of Object.entries(MISNAMED)) { assert.ok(NAMES.some(n => n[0] === id && n[3].test(was)), id); const f = `dist/p/${id}/index.html`; if (fs.existsSync(f)) assert.ok(fs.readFileSync(f, 'utf8').includes(`‘${was}’라고 잘못 적었어요`), id); } });
test('키와 답변 원문이 나가지 않는다', () => { const key = process.env.GENRANK_API_KEY; for (const f of [...fs.globSync('dist/**/*.{html,js,json}'), ...fs.globSync('{src,scripts,tests,docs,.github}/**/*.{js,mjs,py,yml,md}'), 'README.md', 'data/perfumes.json']) { const s = fs.readFileSync(f, 'utf8'); if (key) assert.ok(!s.includes(key), f); assert.ok(!/"response_text"/.test(s) || /mjs$/.test(f), f); } assert.match(fs.readFileSync('.gitignore', 'utf8'), /raw_results\.json/); });
test('빈말, 이모지, 그라데이션이 없다', () => { const ours = P.map(p => body(p.s.replace(/<blockquote>[\s\S]*?<\/blockquote>/g, ''))).join('\n'); assert.doesNotMatch(ours, /AI 기반|한눈에|스마트한|혁신|손쉽게|완벽한|맞춤형|\p{Extended_Pictographic}/u); assert.doesNotMatch(fs.readFileSync('src/style.css', 'utf8'), /gradient|box-shadow|backdrop/); });
test('다음에 맡을 물건 고르기 규칙', () => {
  const ps = [{ id: 'a', c: 3, t: [['x', 1], ['y', 1]] }, { id: 'b', c: 2, t: [['x', 1], ['y', 1], ['z', 1]] }, { id: 'c', c: 1, t: [['x', 1], ['w', 1]] }, { id: 'd', c: 1, t: [['v', 1]] }], ids = ['x', 'y', 'z', 'w', 'v', 'u'];
  assert.equal(nextThing(ps, { x: 1 }, ids), 'y'); // 앞선 셋을 2대 1로 가른다
  assert.equal(nextThing(ps, { x: 1, y: 1 }, ids), 'z'); assert.equal(nextThing(ps, { x: 1, y: 1, z: 1 }, ids), 'w'); // 가를 것이 없으면 위 세 향수에 남은 냄새
  assert.equal(nextThing(ps, { x: 1, y: 1, z: 1, w: 1 }, ids), ''); assert.equal(nextThing(ps, { x: 1, y: -1, w: -1 }, ids), ''); // 끝: 남은 향수에 없는 u, v는 묻지 않는다
});
test('줄 세우기 규칙', () => {
  const ps = [{ id: 'a', c: 1, t: [['x', 1], ['y', 1]] }, { id: 'b', c: 9, t: [['x', 1]] }, { id: 'c', c: 1, t: [['x', 1], ['y', 1], ['z', 1]] }, { id: 'd', c: 1, t: [['w', 1]] }], ids = r => r.list.map(x => x.p.id).join('');
  assert.equal(ids(rank(ps, { x: 1, y: 1 })), 'acb'); assert.equal(ids(rank(ps, { x: 1, z: -1 })), 'ba'); assert.equal(rank(ps, { x: 1, z: -1 }).dropped.length, 1); assert.equal(ids(rank(ps, { x: 1, y: 0 })), 'bac'); assert.equal(ids(rank(ps, {})), 'bcad');
  assert.deepEqual(decode('#' + encode({ x: 1, y: -1, z: 0 }), ['x', 'y', 'z']), { x: 1, y: -1 }); assert.deepEqual(decode('#y=x.<b>', ['x']), { x: 1 });
});
