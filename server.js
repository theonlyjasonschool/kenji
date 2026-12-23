import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const INDEX_FILE = path.join(__dirname, 'index.html');

app.get('/sw.js', (_req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Service-Worker-Allowed', '/');
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(PUBLIC_DIR, 'sw.js'));
});

app.get('/manifest.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.sendFile(path.join(PUBLIC_DIR, 'manifest.json'));
});

app.get('/.well-known/assetlinks.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.sendFile(path.join(PUBLIC_DIR, '.well-known', 'assetlinks.json'), { dotfiles: 'allow' });
});

app.use(express.static(PUBLIC_DIR, { dotfiles: 'ignore' }));

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(INDEX_FILE);
});

app.use((_req, res) => {
  res.sendFile(INDEX_FILE);
});

app.listen(PORT, HOST, () => {
  console.log(`Kenji server listening on http://${HOST}:${PORT}`);
});
