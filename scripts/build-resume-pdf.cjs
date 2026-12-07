// Rebuilds resume.pdf from resume.html with Chromium's print engine, so the PDF is real,
// selectable text in one column: what applicant-tracking systems parse best.
// Usage (from the repo root):  npx playwright install chromium  (once), then  node scripts/build-resume-pdf.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(root, 'resume.html'), { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: path.join(root, 'resume.pdf'), format: 'A4', preferCSSPageSize: true, printBackground: false, tagged: true, outline: true });
  await browser.close();
  console.log('resume.pdf written');
})();
