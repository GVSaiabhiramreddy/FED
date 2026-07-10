const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  try {
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000); // Wait for animations to load
    
    await page.screenshot({
      path: '/home/z/my-project/download/preview-screenshot.png',
      fullPage: false
    });
    console.log('Screenshot saved!');
  } catch (err) {
    console.error('Error:', err.message);
  }
  
  await browser.close();
})();
