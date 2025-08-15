const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Pages you want to save (add more if needed)
const pages = [
  'https://mytravelinfo.co.uk/',
  'https://mytravelinfo.co.uk/about/',
  'https://mytravelinfo.co.uk/contact/',
  // Add more links you want to capture
];

const saveDir = path.join(__dirname, 'site-clone');
if (!fs.existsSync(saveDir)) fs.mkdirSync(saveDir);

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 200;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 200);
    });
  });
}

(async () => {
  const browser = await puppeteer.launch({ headless: true });

  for (let url of pages) {
    console.log(`Saving page: ${url}`);
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });
    await autoScroll(page);

    // Save HTML
    const html = await page.content();
    const fileName = url
      .replace('https://mytravelinfo.co.uk', '')
      .replace(/\//g, '_') || 'index';
    fs.writeFileSync(path.join(saveDir, `${fileName}.html`), html);

    // Save screenshot for reference
    await page.screenshot({ path: path.join(saveDir, `${fileName}.png`), fullPage: true });
  }

  await browser.close();
  console.log('✅ All pages saved in site-clone folder');
})();
