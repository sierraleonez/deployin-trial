// downtime-app-3 — versi 3 (good follow-up update)
'use strict';

const http = require('node:http');

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('downtime-app-3 versi 3\n');
    return;
  }

  if (req.method === 'GET' && url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('ok\n');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('not found\n');
});

server.listen(PORT, () => {
  console.log(`downtime-app-3 versi 3 listening on port ${PORT}`);
});
