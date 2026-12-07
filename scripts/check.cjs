// Pre-publish check for msaevan.com. No dependencies: node scripts/check.cjs
// Catches the mistakes that are easy to make when editing the HTML by hand.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const pages = ['index.html', 'resume.html', '404.html'];
let fails = 0, warns = 0;
const fail = m => { fails++; console.log('FAIL ' + m); };
const warn = m => { warns++; console.log('WARN ' + m); };

for (const f of pages) {
  const html = read(f);
  const csp = (html.match(/img-src ([^;]+)/) || [, ''])[1].split(/\s+/);
  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
    if (!/\salt="/.test(tag)) fail(`${f}: image without alt text: ${src}`);
    if (!/\swidth="/.test(tag) || !/\sheight="/.test(tag)) warn(`${f}: image without width/height (causes layout shift): ${src}`);
    if (src && /^https?:/.test(src)) {
      const origin = new URL(src).origin;
      if (!csp.includes(origin)) fail(`${f}: ${origin} is not in the Content-Security-Policy img-src, so the browser will block ${src}`);
    }
  }
  // local files referenced by src, href and srcset must exist
  const refs = [...html.matchAll(/\s(?:src|href)="([^"#?]+)[^"]*"/g)].map(m => m[1])
    .concat([...html.matchAll(/srcset="([^"]+)"/g)].flatMap(m => m[1].split(',').map(s => s.trim().split(/\s+/)[0])));
  for (const r of new Set(refs)) {
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(r) || r === '/' || r === './') continue;
    if (!fs.existsSync(path.join(root, r.replace(/^\//, '')))) fail(`${f}: missing file ${r}`);
  }
  // in-page anchors must point at an id
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!new RegExp(`id="${m[1]}"`).test(html)) fail(`${f}: link to #${m[1]} has no matching id`);
}

// the same fact must read the same everywhere
const facts = [
  ['hackathons in 2026', /(\d+)\s+(?:free\s+)?hackathons/gi],
  ['community size', /(\d[\d,]*\+)\s*(?:-member|members|member)/gi],
];
for (const [name, re] of facts) {
  const seen = {};
  for (const f of ['index.html', 'resume.html', 'llms.txt']) {
    if (!fs.existsSync(path.join(root, f))) continue;
    for (const m of read(f).matchAll(re)) (seen[m[1]] = seen[m[1]] || new Set()).add(f);
  }
  const vals = Object.keys(seen);
  if (vals.length > 1) warn(`${name} differs between files: ` + vals.map(v => `${v} in ${[...seen[v]].join(', ')}`).join('; '));
}

// resume.pdf must be rebuilt after resume.html changes
const t = f => fs.statSync(path.join(root, f)).mtimeMs;
if (t('resume.html') > t('resume.pdf') + 1000) warn('resume.html is newer than resume.pdf: run node scripts/build-resume-pdf.cjs');

// sitemap and structured data dates
const today = new Date().toISOString().slice(0, 10);
const lm = (read('sitemap.xml').match(/<lastmod>([^<]+)/) || [])[1];
const dm = (read('index.html').match(/"dateModified":"([^"]+)"/) || [])[1];
if (lm !== dm) warn(`sitemap.xml lastmod (${lm}) and index.html dateModified (${dm}) differ; set both to the publish date (today is ${today})`);

console.log(`\n${fails} failed, ${warns} warnings`);
process.exit(fails ? 1 : 0);
