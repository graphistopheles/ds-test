// Servidor de desarrollo del playground, sin dependencias:
//   construye tokens → genera código → construye el playground, sirve apps/playground/dist
//   y recarga el navegador cuando cambian specs/, adapters/vanilla/ o apps/playground/src/.
//   npm run dev [-- --port 4321]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT } from './lib/specs.mjs';

const argv = process.argv.slice(2);
const PORT = Number(argv.includes('--port') ? argv[argv.indexOf('--port') + 1] : process.env.PORT ?? 4321);
const DIST = path.join(ROOT, 'apps/playground/dist');
const STEPS = [['packages/tokens/build.mjs'], ['scripts/validate-specs.mjs'], ['scripts/generate.mjs'], ['apps/playground/build.mjs']];
const clients = new Set();

function build() {
  const t = Date.now();
  for (const [script] of STEPS) {
    const r = spawnSync(process.execPath, [path.join(ROOT, script)], { cwd: ROOT, encoding: 'utf8' });
    if (r.status !== 0) {
      console.error(`✖ ${script}\n${r.stdout}${r.stderr}`);
      return false;
    }
  }
  console.log(`✔ reconstruido en ${Date.now() - t} ms`);
  return true;
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
// Una sola conexión por pestaña: el navegador admite unas seis por servidor. Las pantallas en iframe no abren otra.
const LIVE = `<script>if (self === top) { const live = new EventSource('/__live'); live.onmessage = () => location.reload(); addEventListener('pagehide', () => live.close()); }</script>`;
http
  .createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (url === '/__live') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      res.write(': ok\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    let file = path.join(DIST, url.endsWith('/') ? `${url}index.html` : url);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    // Solo archivos dentro de dist (con separador: "dist-otro" no cuenta) y que existan.
    if (!(file === DIST || file.startsWith(DIST + path.sep)) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404).end('No encontrado');
      return;
    }
    let body = fs.readFileSync(file);
    if (file.endsWith('.html')) body = body.toString().replace('</body>', `${LIVE}</body>`);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  })
  .listen(PORT, '127.0.0.1', () => console.log(`\n  Playground en http://localhost:${PORT}\n  Edita specs/ y la página se recarga.\n`));

build();
let timer;
for (const dir of ['specs', 'adapters/vanilla/src', 'apps/playground/src', 'ds.config.json']) {
  fs.watch(path.join(ROOT, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (build()) for (const c of clients) c.write('data: reload\n\n');
    }, 150);
  });
}
