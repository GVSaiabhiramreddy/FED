import { createServer } from 'http';
import { readFile, readdir, stat } from 'fs/promises';
import { join, extname } from 'path';

const PORT = 3000;
const DIR = '/home/z/my-project/out';

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

async function handle(req, res) {
  let urlPath = req.url.split('?')[0];
  
  // Remove trailing slash for dir lookups
  if (urlPath.endsWith('/')) urlPath = urlPath.slice(0, -1);
  
  let filePath = join(DIR, urlPath);
  
  try {
    let s = await stat(filePath);
    if (s.isDirectory()) {
      // Try index.html in directory
      try {
        let indexPath = join(filePath, 'index.html');
        await stat(indexPath);
        filePath = indexPath;
        s = await stat(filePath);
      } catch {
        // No index.html, try .html extension
        try {
          filePath = filePath + '.html';
          s = await stat(filePath);
        } catch {
          res.writeHead(404, {'Content-Type': 'text/html'});
          res.end('<h1>404 Not Found</h1>');
          return;
        }
      }
    } else if (!extname(filePath)) {
      // No extension, try .html
      try {
        let htmlPath = filePath + '.html';
        await stat(htmlPath);
        filePath = htmlPath;
        s = await stat(filePath);
      } catch {}
    }
    
    const ext = extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const data = await readFile(filePath);
    
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=3600',
    });
    res.end(data);
  } catch (e) {
    // Try the flat .html file (e.g., /about → about.html)
    try {
      let flatFile = join(DIR, urlPath.slice(1) + '.html');
      const data = await readFile(flatFile);
      res.writeHead(200, {'Content-Type': 'text/html'});
      res.end(data);
    } catch {
      res.writeHead(404, {'Content-Type': 'text/html'});
      res.end('<h1>404 Not Found</h1>');
    }
  }
}

const server = createServer(handle);
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Static server running on http://0.0.0.0:${PORT}`);
});
