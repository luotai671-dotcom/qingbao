import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

async function loadGoTargets(servicesPath) {
  const raw = JSON.parse(await fs.readFile(servicesPath, 'utf8'));
  const map = new Map();
  for (const item of raw) {
    if (item && item.id && item.affiliate_url) {
      map.set(String(item.id).toLowerCase(), String(item.affiliate_url));
    }
  }
  return map;
}

async function resolveStaticFile(distDir, pathname) {
  const decoded = decodeURIComponent(pathname);
  const safeParts = decoded.split('/').filter((seg) => seg && seg !== '.' && seg !== '..');
  const candidate = path.join(distDir, ...safeParts);

  if (!candidate.startsWith(distDir)) {
    return null;
  }

  try {
    const stat = await fs.stat(candidate);
    if (stat.isFile()) {
      return candidate;
    }
    if (stat.isDirectory()) {
      const idx = path.join(candidate, 'index.html');
      const idxStat = await fs.stat(idx);
      if (idxStat.isFile()) return idx;
    }
  } catch {
    // 尝试补 .html
  }

  if (!decoded.endsWith('/')) {
    const htmlCandidate = `${candidate}.html`;
    try {
      const stat = await fs.stat(htmlCandidate);
      if (stat.isFile()) return htmlCandidate;
    } catch {
      // ignore
    }
  }

  return null;
}

export async function createAppServer({
  distDir = path.join(ROOT, 'dist'),
  servicesPath = path.join(ROOT, 'src', 'data', 'services.json')
} = {}) {
  const goTargets = await loadGoTargets(servicesPath);

  const server = http.createServer(async (req, res) => {
    try {
      const method = req.method || 'GET';
      if (method !== 'GET' && method !== 'HEAD') {
        res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Method Not Allowed');
        return;
      }

      const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
      const pathname = urlObj.pathname;

      // 服务端 302 直达路由：/go/<id> 或 /go/<id>/
      const goMatch = pathname.match(/^\/go\/([a-z0-9_-]+)\/?$/i);
      if (goMatch) {
        const id = goMatch[1].toLowerCase();
        const target = goTargets.get(id);
        if (!target) {
          res.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
            'X-Robots-Tag': 'noindex, nofollow'
          });
          res.end('Not Found');
          return;
        }

        res.writeHead(302, {
          Location: target,
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
          Pragma: 'no-cache',
          'Referrer-Policy': 'no-referrer',
          'X-Robots-Tag': 'noindex, nofollow'
        });
        res.end();
        return;
      }

      const filePath = await resolveStaticFile(distDir, pathname);
      if (filePath) {
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const data = await fs.readFile(filePath);
        res.writeHead(200, {
          'Content-Type': contentType,
          'X-Content-Type-Options': 'nosniff'
        });
        if (method === 'HEAD') res.end();
        else res.end(data);
        return;
      }

      const notFoundPath = path.join(distDir, '404.html');
      try {
        const notFoundHtml = await fs.readFile(notFoundPath);
        res.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, follow'
        });
        if (method === 'HEAD') res.end();
        else res.end(notFoundHtml);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
      }
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
    }
  });

  return server;
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const port = Number(process.env.PORT || 4321);
  const host = process.env.HOST || '127.0.0.1';
  const server = await createAppServer();
  server.listen(port, host, () => {
    console.log(`机场情报观察站本地预览服务已启动: http://${host}:${port}`);
    console.log('支持静态页面与 /go/<id> 服务端 HTTP 302 无感直达跳转');
  });
}
