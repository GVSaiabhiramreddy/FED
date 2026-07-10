import { createServer } from 'http';

const next = (await import('next')).default;
const app = next({ dev: false, hostname: '0.0.0.0', port: 3000 });
const handle = app.getRequestHandler();

await app.prepare();

const server = createServer(async (req, res) => {
  try {
    await handle(req, res);
  } catch (err) {
    console.error('Error:', err.message);
    res.writeHead(500);
    res.end('Error');
  }
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Server ready on 0.0.0.0:3000');
});

setInterval(() => {}, 60000);
