// 만든 페이지를 이 컴퓨터에서 보기: node scripts/serve.mjs  → http://127.0.0.1:4173
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist'), port = +(process.env.PORT ?? 4173);
const TYPE = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((q, r) => {
  let f; try { f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); } catch { r.writeHead(400); return r.end(); }
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  if (f.endsWith(path.sep)) f += 'index.html';
  const ok = fs.existsSync(f) && fs.statSync(f).isFile(); if (!ok) f = path.join(root, '404.html');
  r.writeHead(ok ? 200 : 404, { 'content-type': (TYPE[path.extname(f)] ?? 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-cache' }); fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`));
