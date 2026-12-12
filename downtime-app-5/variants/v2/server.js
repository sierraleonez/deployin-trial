// downtime-app-5 — versi 2 (DELIBERATELY BROKEN update for the boot-failure test)
//
// Build passes (node --check is happy: the syntax is fine), but at startup the
// app throws and exits with a non-zero code. It never binds the port.
'use strict';

console.error('deliberate throw on boot for the boot-failure test');

process.env.DEFINITELY_MISSING_VALUE.trim();

// Unreachable: the line above throws. Kept so the file reads like a normal app.
const http = require('node:http');
const PORT = Number(process.env.PORT) || 3000;
http.createServer((req, res) => res.end('never reached')).listen(PORT);
