import puppeteer from 'puppeteer';
import fs from 'fs';

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.goto('https://dhruvsonagra.me/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // Wait an extra 2 seconds for JS components to render
    await new Promise(r => setTimeout(r, 2000));
    const html = await page.evaluate(() => document.documentElement.outerHTML);
    fs.writeFileSync('c:\\Users\\Dharmi\\OneDrive\\Desktop\\PORTFOLIO1\\dom.html', html);
    await browser.close();
    console.log('DOM extracted to dom.html');
  } catch (error) {
    console.error('Error extracting DOM:', error);
  }
})();
