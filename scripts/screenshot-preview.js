const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http');

(async () => {
  // Launch browser first (heavy memory allocation)
  console.log('Launching browser...');
  const browser = await chromium.launch({ 
    headless: true, 
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--single-process']
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  console.log('Browser launched');
  
  // Start services after browser
  console.log('Starting Next.js...');
  const nextProc = spawn('npx', ['next', 'start', '-p', '3001'], { 
    cwd: '/home/z/my-project',
    stdio: 'pipe',
    env: { ...process.env, NODE_ENV: 'production' }
  });
  
  const proxyProc = spawn('node', ['/home/z/my-project/scripts/proxy-only.cjs'], {
    stdio: 'pipe'
  });
  
  // Wait for server to be ready
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 1000));
    try {
      const res = await new Promise((resolve, reject) => {
        http.get('http://127.0.0.1:3000/', (r) => resolve(r)).on('error', reject);
      });
      if (res.statusCode === 200) {
        console.log('Server ready!');
        break;
      }
    } catch (e) {}
  }
  
  try {
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle', timeout: 30000 });
    console.log('Page loaded!');
    await page.waitForTimeout(5000);
    
    const title = await page.title();
    console.log('Title:', title);
    
    const bodyLen = await page.evaluate(() => document.body?.innerText?.length || 0);
    console.log('Body text length:', bodyLen);
    
    await page.screenshot({
      path: '/home/z/my-project/download/preview-screenshot.png',
      fullPage: false
    });
    console.log('Screenshot saved!');
  } catch (err) {
    console.error('Navigation error:', err.message);
  }
  
  // Cleanup
  try { nextProc.kill(); } catch(e) {}
  try { proxyProc.kill(); } catch(e) {}
  await browser.close();
  console.log('Done');
})();
