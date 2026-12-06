import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createApiHandler } from './app.mjs';

const PORT = Number(process.env.PORT || 4000);
const apiHandler = createApiHandler();
const distDir = path.resolve(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  const handled = await apiHandler(req, res);
  if (handled) return;

  // Serve built frontend in standalone production mode if dist/ exists
  if (fs.existsSync(distDir)) {
    const urlPath = (req.url || '/').split('?')[0];
    const relPath = decodeURIComponent(urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, ''));
    let filePath = path.resolve(distDir, relPath);

    if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(distDir, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    });
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Not found' }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`CodeViva SQLite Auth & API server running on http://localhost:${PORT}`);
});
