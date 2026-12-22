# portfolio-2026

Personal site and résumé of Shahriar Azad Evan, served at https://msaevan.com via GitHub Pages.

- `index.html`: the portfolio. Hand-written HTML/CSS with a little vanilla JS (theme toggle, section marker in the nav). The hero entrance is plain CSS; scroll effects use native CSS scroll-driven animations where supported, and all motion switches off for reduced-motion users. All content is in the HTML without JS.
- `resume.html`: single-column, ATS-friendly résumé. `node scripts/build-resume-pdf.cjs` rebuilds `resume.pdf` (2 pages, A4, tagged text).
- `fonts/google-sans-flex.woff2`: Google Sans Flex, the site typeface (SIL OFL, see `fonts/LICENSE.txt`).
- SEO: JSON-LD graph (WebSite, ProfilePage, Person, Machine Learning Bangladesh and Cedar Initiative as organizations, the programs as Events; BreadcrumbList on the résumé), Open Graph/Twitter cards (`og-card.png`), favicons and `site.webmanifest` (anime-style site icon), image `sitemap.xml`, `robots.txt`, `404.html`.

Regenerating `resume.pdf`: serve the folder over HTTP (fonts don't load from `file://`), open `resume.html` and print to PDF (A4), or use Playwright's `page.pdf({ format: 'A4', preferCSSPageSize: true })`.

Updating the site: see [MAINTAINING.md](MAINTAINING.md). Run `node scripts/check.cjs` before publishing.
