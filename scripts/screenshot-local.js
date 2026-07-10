const { chromium } = require('playwright');

(async () => {
  // Browser-first approach: launch browser first (heavy memory allocation)
  console.log('Launching browser...');
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // Start server after browser is launched
  console.log('Starting server...');
  const { spawn } = require('child_process');
  const server = spawn('npx', ['next', 'dev', '--port', '3001'], {
    cwd: '/home/z/my-project',
    env: { ...process.env, PORT: '3001' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  
  // Wait for server to be ready
  for (let i = 0; i < 30; i++) {
    try {
      const http = require('http');
      await new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3001/', (res) => {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => resolve(res.statusCode));
        });
        req.on('error', reject);
        req.setTimeout(2000, () => { req.destroy(); reject(new Error('timeout')); });
      });
      console.log('Server is ready!');
      break;
    } catch (e) {
      if (i === 29) { console.error('Server never became ready'); process.exit(1); }
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  
  // Now navigate
  console.log('Navigating...');
  await page.goto('http://localhost:3001/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(4000); // Wait for animations
  
  // Scroll to ensure hero is visible
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);
  
  console.log('Taking screenshot...');
  await page.screenshot({
    path: '/home/z/my-project/download/hero-colorful.png',
    fullPage: false,
  });
  console.log('Screenshot saved to /home/z/my-project/download/hero-colorful.png');
  
  await browser.close();
  server.kill();
  process.exit(0);
})();