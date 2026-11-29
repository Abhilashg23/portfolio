import { createServer } from 'node:http';
import { existsSync, statSync, createReadStream } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out', import.meta.url));
const port = Number(process.env.PORT ?? 4188);
const base = '/portfolio/';
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.pdf':'application/pdf', '.woff2':'font/woff2', '.webp':'image/webp', '.txt':'text/plain', '.xml':'application/xml' };

createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (path === '/portfolio') { res.writeHead(301, { Location: base }).end(); return; }
  let file = resolve(root, path.slice(base.length));
  let status = 200;
  if (path.startsWith(base) && (file === root || file.startsWith(root + sep)) && existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) { res.writeHead(301, { Location: path + '/' }).end(); return; }
    file = resolve(file, 'index.html');
  }
  if (!path.startsWith(base) || !file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) {
    file = resolve(root, '404.html'); status = 404;
  }
  res.writeHead(status, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + base));
