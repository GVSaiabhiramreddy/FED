const http = require('http');
const net = require('net');

const TARGET = '127.0.0.1';
const TPORT = 3001;
const LPORT = 3000;

const server = http.createServer((cReq, cRes) => {
  const opts = {
    hostname: TARGET,
    port: TPORT,
    path: cReq.url,
    method: cReq.method,
    headers: { ...cReq.headers, host: `localhost:${TPORT}` },
  };
  const pReq = http.request(opts, (pRes) => {
    cRes.writeHead(pRes.statusCode, pRes.headers);
    pRes.pipe(cRes);
  });
  pReq.on('error', () => {
    if (!cRes.headersSent) {
      cRes.writeHead(502, { 'Content-Type': 'text/plain' });
    }
    cRes.end('Next.js restarting...');
  });
  cReq.pipe(pReq);
});

server.on('upgrade', (cReq, cSock, head) => {
  const t = net.connect(TPORT, TARGET, () => { t.write(head); });
  const headers = Object.entries(cReq.headers).map(([k, v]) => `${k}: ${v}`).join('\r\n');
  t.write(`GET ${cReq.url} HTTP/1.1\r\nHost: ${TARGET}:${TPORT}\r\n${headers}\r\n\r\n`);
  cSock.pipe(t);
  t.pipe(cSock);
  t.on('error', () => cSock.destroy());
  cSock.on('error', () => t.destroy());
});

server.listen(LPORT, '0.0.0.0', () => {
  console.log(`Proxy: :${LPORT} -> ${TARGET}:${TPORT}`);
});