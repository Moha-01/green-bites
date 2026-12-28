// Kleiner Server für die Browsertests: node tests/server.mjs <ordner> <port>
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';

const [dir, port] = process.argv.slice(2);
const root = resolve(dir);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const relative = decodeURIComponent(pathname).replace(/^\/green-bites(?=\/|$)/, '');
  // Alles außerhalb von /green-bites/ ist 404, genau wie auf GitHub Pages
  let file = pathname.startsWith('/green-bites') ? join(root, relative) : join(root, '__fehlt__');
  if (!extname(file)) file = join(file, 'index.html');
  try {
    if (!file.startsWith(root + sep)) throw new Error('außerhalb');
    const body = await readFile(file);
    response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404, { 'content-type': types['.html'] });
    response.end(await readFile(join(root, '404.html')));
  }
}).listen(Number(port));
