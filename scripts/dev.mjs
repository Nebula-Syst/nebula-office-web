// Servidor local: http://localhost:5240. Reconstruye al guardar.
import { spawnSync } from 'node:child_process';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const port = Number(process.env.PORT) || 5240;
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8', xml: 'application/xml' };
// En otro proceso, para que Node no reutilice las páginas que ya tenía cargadas.
const build = () => spawnSync(process.execPath, ['scripts/build.mjs'], { cwd: root, stdio: 'inherit' });

build();
let timer;
for (const dir of ['src', 'data', 'public']) {
  watch(path.join(root, dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(build, 150); });
}

http.createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  let file = path.join(dist, pathname);
  if (file !== dist && !file.startsWith(dist + path.sep)) return res.writeHead(403).end();
  if ((await stat(file).catch(() => null))?.isDirectory()) {
    if (!pathname.endsWith('/')) return res.writeHead(301, { location: `${pathname}/` }).end();
    file = path.join(file, 'index.html');
  }
  const body = await readFile(file).catch(() => null);
  res.writeHead(body ? 200 : 404, { 'content-type': body ? TYPES[file.split('.').pop()] ?? 'application/octet-stream' : TYPES.html, 'cache-control': 'no-store' });
  res.end(body ?? await readFile(path.join(dist, '404.html')));
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
