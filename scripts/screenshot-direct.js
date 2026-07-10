const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  try {
    await page.goto('http://127.0.0.1:3001/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(4000);
    
    await page.screenshot({
      path: '/home/z/my-project/download/preview-home.png',
      fullPage: false
    });
    console.log('Homepage screenshot saved!');

    // Also capture hotel page
    await page.goto('http://127.0.0.1:3001/hotel', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(3000);
    await page.screenshot({
      path: '/home/z/my-project/download/preview-hotel.png',
      fullPage: false
    });
    console.log('Hotel page screenshot saved!');
  } catch (err) {
    console.error('Error:', err.message);
  }
  
  await browser.close();
})();