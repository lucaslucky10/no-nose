// 가짜 GenRank 서버로 실패마다 예전 데이터가 남고 안내가 바뀌는지 본다
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process'; import test from 'node:test'; import assert from 'node:assert/strict';
const run = { runs: [{ status: 'running', week_start: '2027-01-03' }, { status: 'completed', week_start: '2026-12-27' }] };
const cases = { key: [401], limit: [429], down: [503], slow: ['hang'], odd: ['<html>'], empty: [run, { questions: [] }], blank: [run, { questions: [{ slug: 'a', status: 'active' }] }, { results: [{ responses: [] }] }],
  same: [{ runs: [{ status: 'completed', week_start: '2026-12-20' }] }], good: [run, { questions: [{ slug: 'a', status: 'active' }] }, { results: [{ responses: [{ week_start: '2026-12-27' }] }] }] };
for (const [name, steps] of Object.entries(cases)) test(name, { concurrency: true }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nn-')), seen = []; fs.writeFileSync(dir + '/perfumes.json', '{"week":"2026-12-20"}'); fs.writeFileSync(dir + '/raw_results.json', 'OLD');
  const srv = http.createServer((q, r) => { const s = steps[Math.min(seen.length, steps.length - 1)]; seen.push(q.url); if (s === 'hang') return; if (typeof s === 'number') { r.writeHead(s); return r.end('{}'); } r.end(typeof s === 'string' ? s : JSON.stringify(s)); }).listen(0);
  await new Promise(r => srv.once('listening', r));
  const p = spawn(process.execPath, ['scripts/fetch.mjs'], { env: { ...process.env, GENRANK_API_KEY: 'test-only', GENRANK_BASE: `http://127.0.0.1:${srv.address().port}`, DATA_DIR: dir, GENRANK_GAP: 5, GENRANK_TIMEOUT: 400 } });
  let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d); const code = await new Promise(r => p.on('close', r)); srv.closeAllConnections(); srv.close();
  const s = JSON.parse(fs.readFileSync(dir + '/status.json', 'utf8')), raw = fs.readFileSync(dir + '/raw_results.json', 'utf8'); fs.rmSync(dir, { recursive: true });
  assert.equal(code, 0); assert.ok(!out.includes('test-only')); const want = { slow: 'down', blank: 'empty' }[name] ?? name;
  if (name === 'good') { assert.ok(s.ok); assert.notEqual(raw, 'OLD'); assert.match(seen[2], /slugs=a$/); } else { assert.equal(raw, 'OLD'); if (name === 'same') { assert.ok(s.ok); assert.equal(seen.length, 1); } else { assert.equal(s.ok, false); assert.equal(s.kind, want); assert.ok(s.message); } }
});
