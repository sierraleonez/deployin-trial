// downtime-app-4 — versi 2 (DELIBERATELY BROKEN update for the failed-update test)
//
// This version is supposed to be a normal update to "versi 2", but it is
// broken ON PURPOSE: it never crashes and stays alive, but it IGNORES
// process.env.PORT and listens on a fixed port (9999) instead. From the
// outside the new version therefore never answers on the address deployin
// expects, while the old version keeps serving. Do not "fix" this.
'use strict';

const http = require('node:http');

// Deliberate bug: the real port (process.env.PORT) is ignored on purpose.
const PORT = 9999;

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('downtime-app-4 versi 2\n');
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

server.on('error', (err) => {
  // Even if port 9999 is taken, stay alive instead of crashing.
  console.error(`versi 2 could not listen on port ${PORT}: ${err && err.message}`);
});

server.listen(PORT, () => {
  console.error(
    `downtime-app-4 versi 2 (broken on purpose) is listening on port ${PORT}, ` +
      `IGNORING PORT=${process.env.PORT}`,
  );
});
