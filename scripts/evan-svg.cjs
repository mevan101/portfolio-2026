// Cleans the character drawings exported from Figma (illustrations/evan/*.svg):
// drops the white backdrop and frame clip, crops the viewBox to the drawing,
// sets the ink to the site's navy and rounds coordinates to one decimal.
// Run after replacing or adding an export:  node scripts/evan-svg.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const DIR = path.join(__dirname, '..', 'illustrations', 'evan');
const INK = '#0f1b33';
const PAD = 10;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.svg'))) {
    const file = path.join(DIR, f);
    let s = fs.readFileSync(file, 'utf8');
    // the full-frame white rectangle Figma puts behind the drawing
    s = s.replace(/<path d="M\d+ 0H\d+V\d+H\d+V0Z" fill="white"\/>\s*/, '');
    s = s.replace(/<g clip-path="url\(#[^)]+\)">/, '<g>');
    s = s.replace(/<defs>[\s\S]*?<\/defs>\s*/, '');
    s = s.replace(/="black"/g, `="${INK}"`);
    s = s.replace(/-?\d+\.\d{2,}/g, n => String(Math.round(parseFloat(n) * 10) / 10));
    // crop to what is drawn
    const box = await page.evaluate(src => {
      document.body.innerHTML = src;
      const svg = document.querySelector('svg');
      const b = svg.querySelector('g').getBBox();
      return { x: b.x, y: b.y, w: b.width, h: b.height };
    }, s);
    const x = Math.floor(box.x - PAD), y = Math.floor(box.y - PAD);
    const w = Math.ceil(box.w + PAD * 2), h = Math.ceil(box.h + PAD * 2);
    s = s.replace(/<svg width="\d+" height="\d+" viewBox="[^"]*"/,
      `<svg width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"`);
    fs.writeFileSync(file, s.trim() + '\n');
    console.log(f.padEnd(18), `${w}×${h}`, `${(s.length / 1024).toFixed(1)} KB`);
  }
  await browser.close();
})();
