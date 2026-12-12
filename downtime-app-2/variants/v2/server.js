// deliberate syntax error for the build-failure test
// downtime-app-2 — versi 2 (DELIBERATELY BROKEN update: the BUILD fails)
'use strict';

const http = require('node:http');

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('downtime-app-2 versi 2\n');
    return;
  // deliberate syntax error for the build-failure test

  if (req.method === 'GET' && url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok\n');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('not found\n');
});

server.listen(PORT, () => {
  console.log(`downtime-app-2 versi 2 listening on port ${PORT}`);
});
// NOTE: the closing brace of this file is intentionally missing — see the test.
