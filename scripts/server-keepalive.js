const { spawn } = require('child_process');

const PROJECT_DIR = '/home/z/my-project';
const PORT = 3000;

function startServer() {
  console.log(`[${new Date().toISOString()}] Starting Next.js server on port ${PORT}...`);
  
  const child = spawn('npx', ['next', 'start', '-H', '0.0.0.0', '-p', String(PORT)], {
    cwd: PROJECT_DIR,
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, NODE_ENV: 'production', PORT: String(PORT) }
  });

  child.stdout.on('data', (data) => {
    process.stdout.write(data);
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(data);
  });

  child.on('close', (code) => {
    console.log(`[${new Date().toISOString()}] Server exited with code ${code}. Restarting in 2s...`);
    setTimeout(startServer, 2000);
  });

  child.on('error', (err) => {
    console.error(`[${new Date().toISOString()}] Server error:`, err.message);
    setTimeout(startServer, 2000);
  });
}

process.on('SIGTERM', () => { process.exit(0); });
process.on('SIGINT', () => { process.exit(0); });

startServer();