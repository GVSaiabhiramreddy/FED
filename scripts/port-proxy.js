const http = require('http');
const net = require('net');

const TARGET_HOST = '127.0.0.1';
const TARGET_PORT = 3001;
const LISTEN_PORT = 3000;

const server = http.createServer((clientReq, clientRes) => {
  const options = {
    hostname: TARGET_HOST,
    port: TARGET_PORT,
    path: clientReq.url,
    method: clientReq.method,
    headers: clientReq.headers,
  };

  const proxyReq = http.request(options, (proxyRes) => {
    clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(clientRes);
  });

  proxyReq.on('error', (err) => {
    console.error('Proxy error:', err.message);
    if (!clientRes.headersSent) {
      clientRes.writeHead(502, { 'Content-Type': 'text/plain' });
    }
    clientRes.end('Bad Gateway');
  });

  clientReq.pipe(proxyReq);
});

// WebSocket support
server.on('upgrade', (clientReq, clientSocket, head) => {
  const target = net.connect(TARGET_PORT, TARGET_HOST, () => {
    target.write(head);
    const targetSocket = target;
    targetSocket.write(
      `GET ${clientReq.url} HTTP/1.1\r\n` +
      `Host: ${TARGET_HOST}:${TARGET_PORT}\r\n` +
      Object.entries(clientReq.headers).map(([k, v]) => `${k}: ${v}`).join('\r\n') +
      '\r\n\r\n'
    );
  });

  target.on('error', (err) => {
    console.error('WS proxy error:', err.message);
    clientSocket.destroy();
  });

  clientSocket.pipe(target);
  target.pipe(clientSocket);
});

server.listen(LISTEN_PORT, '0.0.0.0', () => {
  console.log(`Proxy: :${LISTEN_PORT} -> ${TARGET_HOST}:${TARGET_PORT}`);
});

// Keep-alive check: try connecting to target every 5s, restart Next.js if down
const { spawn } = require('child_process');
let nextProcess = null;

function startNext() {
  console.log(`[${new Date().toISOString()}] Starting Next.js on port ${TARGET_PORT}...`);
  nextProcess = spawn('npx', ['next', 'start', '-H', '0.0.0.0', '-p', String(TARGET_PORT)], {
    cwd: '/home/z/my-project',
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, NODE_ENV: 'production', PORT: String(TARGET_PORT) }
  });

  nextProcess.stdout.on('data', (d) => process.stdout.write(d));
  nextProcess.stderr.on('data', (d) => process.stderr.write(d));

  nextProcess.on('close', (code) => {
    console.log(`[${new Date().toISOString()}] Next.js exited (code ${code}). Restarting...`);
    setTimeout(startNext, 2000);
  });

  nextProcess.on('error', (err) => {
    console.error(`[${new Date().toISOString()}] Next.js error:`, err.message);
    setTimeout(startNext, 2000);
  });
}

process.on('SIGTERM', () => { process.exit(0); });
process.on('SIGINT', () => { process.exit(0); });

startNext();