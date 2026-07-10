const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  const pages = ['/', '/about', '/hotel', '/gallery', '/founders', '/careers', '/contact'];
  
  for (const url of pages) {
    try {
      const resp = await page.goto(`http://127.0.0.1:3001${url}`, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(2000);
      
      // Check for error overlays
      const errors = await page.locator('text=/error|Error|ERROR/').count();
      const statusCode = resp ? resp.status() : 'no response';
      
      console.log(`${url}: ${statusCode}, error elements: ${errors}`);
      
      if (errors > 0) {
        await page.screenshot({ path: `/home/z/my-project/download/debug${url.replace(/\//g, '_')}.png` });
      }
    } catch (err) {
      console.error(`${url}: FAILED - ${err.message.split('\n')[0]}`);
    }
  }
  
  await browser.close();
  console.log('All pages checked!');
})();