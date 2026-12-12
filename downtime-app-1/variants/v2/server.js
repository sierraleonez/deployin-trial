const http = require('http');

// In-memory flag to simulate downtime
let isBroken = false;

const server = http.createServer((req, res) => {
  // Handle health check
  if (req.url === '/healthz' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok');
    return;
  }

  // Handle break endpoint
  if (req.url === '/break' && req.method === 'GET') {
    isBroken = true;
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('broken\n');
    return;
  }

  // Handle fix endpoint
  if (req.url === '/fix' && req.method === 'GET') {
    isBroken = false;
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('fixed\n');
    return;
  }

  // Handle main page
  if (req.url === '/' && req.method === 'GET') {
    if (isBroken) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('error\n');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('downtime-app-1 versi 2\n');
    }
    return;
  }

  // 404 for other routes
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found\n');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});