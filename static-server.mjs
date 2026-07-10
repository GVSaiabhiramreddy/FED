import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const NEXT_DIR = '/home/z/my-project/.next';
const PORT = 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json',
};

const server = createServer((req, res) => {
  let urlPath = req.url.split('?')[0];
  try {
    let filePath;
    if (urlPath === '/' || urlPath === '') {
      filePath = join(NEXT_DIR, 'server/app/index.html');
    } else if (urlPath.startsWith('/_next/') || urlPath.startsWith('/images/') || urlPath === '/favicon.ico') {
      filePath = join(NEXT_DIR, urlPath);
      if (!filePath.startsWith(NEXT_DIR)) { res.writeHead(403); res.end(); return; }
    } else {
      res.writeHead(302, { Location: '/' }); res.end(); return;
    }
    if (!existsSync(filePath)) { res.writeHead(404); res.end(); return; }
    const content = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
    res.end(content);
  } catch(e) { res.writeHead(500); res.end(); }
});

server.listen(PORT, '0.0.0.0', () => console.log('OK:' + PORT));
setInterval(() => {}, 30000);
