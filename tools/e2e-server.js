'use strict';
// Test fixtures only, loopback only. Never forwards requests to production.
const fs = require('node:fs'),
  path = require('node:path'),
  http = require('node:http');
const root = path.resolve(__dirname, '../_site'),
  sdk = path.dirname(require.resolve('firebase/package.json'));
const config =
  'window.SFQ_EMULATOR=true;window.SFQ_FIREBASE_CONFIG={apiKey:"demo-key",projectId:"demo-sfq-bank",authDomain:"localhost"};window.SFQ_ADMIN_IDS=[];window.SFQ_ADMIN_ID_HASHES=[];window.SFQ_NETWORK_MONITORING={enabled:false};';
const server = http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1:4339'),
      rel = decodeURIComponent(url.pathname).replace(/^\//, '');
    if (rel.includes('..') || rel.includes('\\')) {
      res.writeHead(404);
      return res.end();
    }
    if (/\/(?:analytics|maintenance)\.js$/.test('/' + rel)) {
      res.writeHead(200, { 'Content-Type': 'text/javascript' });
      return res.end('/* Disabled in emulator-only tests. */');
    }
    if (
      rel.endsWith('/data/vocab.json') &&
      (req.headers.cookie || '').includes('sfq_material_test=fail')
    ) {
      res.writeHead(503);
      return res.end('fixture failure');
    }
    const sdkFile = rel.match(/^__sdk__\/(firebase-(?:app|auth|firestore)-compat\.js)$/);
    const file = sdkFile ? path.join(sdk, sdkFile[1]) : path.join(root, rel || 'index.html');
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404);
      return res.end();
    }
    let body = fs.readFileSync(file);
    const ext = path.extname(file);
    if (ext === '.html')
      body = Buffer.from(
        body
          .toString()
          .replace(
            /<script data-sfq-config>[\s\S]*?<\/script>/,
            () => '<script>' + config + '</script>',
          )
          .replace(
            /https:\/\/www\.gstatic\.com\/firebasejs\/[^/]+\/(firebase-(?:app|auth|firestore)-compat\.js)/g,
            '/__sdk__/$1',
          ),
      );
    res.writeHead(200, {
      'Content-Type':
        {
          '.html': 'text/html; charset=utf-8',
          '.js': 'text/javascript; charset=utf-8',
          '.css': 'text/css; charset=utf-8',
          '.json': 'application/json',
          '.png': 'image/png',
          '.svg': 'image/svg+xml',
        }[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(body);
  })
  .listen(4339, '127.0.0.1', () => console.log('Emulator-only UI: http://127.0.0.1:4339'));

module.exports = server;
