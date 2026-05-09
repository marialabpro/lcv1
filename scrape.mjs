import puppeteer from 'puppeteer';
import fs from 'fs';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://lending-club-v2.vercel.app/', { waitUntil: 'networkidle0' });
  const html = await page.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync('lending_club_home.html', html);
  
  await page.goto('https://lending-club-v2.vercel.app/verify', { waitUntil: 'networkidle0' });
  const verifyHtml = await page.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync('lending_club_verify.html', verifyHtml);
  
  await browser.close();
  console.log('done');
})();
