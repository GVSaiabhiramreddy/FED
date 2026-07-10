const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ 
    headless: true, 
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--single-process']
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  try {
    const url = 'https://preview-e49a8ecc-99c4-4bda-95bc-794915f52647.space-z.ai/';
    console.log('Navigating to:', url);
    
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(8000);
    
    const title = await page.title();
    console.log('Title:', title);
    
    const bodyText = await page.evaluate(() => document.body?.innerText?.substring(0, 300));
    console.log('Body text (first 300 chars):', bodyText);
    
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
