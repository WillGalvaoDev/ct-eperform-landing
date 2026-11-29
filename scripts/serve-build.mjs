// Local validation only: no Vite middleware, SPA fallback, CORS or directory listing.
import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.mp4': 'video/mp4' };
// Exercise the configured deployment policy locally; hosted responses still need verification.
const deploymentConfig = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const deploymentHeaders = Object.fromEntries(deploymentConfig.headers[0].headers.map(({ key, value }) => [key, value]));

export async function startBuildServer({ root = 'dist', port = 4173 } = {}) {
  const base = await realpath(resolve(root));
  const server = createServer(async (req, res) => {
    for (const [key, value] of Object.entries(deploymentHeaders)) res.setHeader(key, value);
    const reject = (status) => { res.writeHead(status); res.end(); };
    const origin = `http://127.0.0.1:${server.address().port}`;
    if (req.headers.host !== new URL(origin).host ||
        (req.headers.origin && req.headers.origin !== origin) ||
        req.headers['sec-fetch-site'] === 'cross-site') return reject(403);
    if (!['GET', 'HEAD'].includes(req.method)) return reject(405);
    try {
      const pathname = decodeURIComponent(new URL(req.url, origin).pathname);
      if (pathname.includes('\\') || pathname.includes('\0')) return reject(400);
      const candidate = await realpath(resolve(base, `.${pathname === '/' ? '/index.html' : pathname}`));
      const inside = relative(base, candidate);
      if (!inside || inside.startsWith('..') || isAbsolute(inside) || !(await stat(candidate)).isFile()) return reject(404);
      const raw = await readFile(candidate);
      const acceptsGzip = (req.headers['accept-encoding'] || '').split(',').some(value => /^\s*gzip\s*(?:;\s*q=(?!0(?:\.0*)?\s*$)[\d.]+)?\s*$/.test(value));
      const compressed = acceptsGzip && ['.html', '.js', '.css', '.svg', '.json'].includes(extname(candidate));
      const body = compressed ? gzipSync(raw) : raw;
      res.writeHead(200, { 'Content-Type': mime[extname(candidate)] || 'application/octet-stream', 'Content-Length': body.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Vary': 'Accept-Encoding', ...(compressed ? { 'Content-Encoding': 'gzip' } : {}) });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch { reject(404); }
  });
  await new Promise((ok, fail) => { server.once('error', fail); server.listen(port, '127.0.0.1', ok); });
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const server = await startBuildServer();
  console.log(`Build only: http://127.0.0.1:${server.address().port}`);
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
}
