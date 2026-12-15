# Maintaining msaevan.com

This guide is for whoever updates the site. Everything is plain HTML in two files, `index.html` (the portfolio) and `resume.html` (the résumé). There is no build step, no CMS and no framework. Edit, check, push to `main`, and GitHub Pages publishes it within a minute or two.

## Before you publish

Run this from the repo root:

```bash
node scripts/check.cjs
```

It fails on things that would break the page: an image without alt text, a missing file, a photo host the browser would block, or a menu link that goes nowhere. It warns when a number disagrees between files (for example "15 hackathons" in one place and "11" in another), when `resume.pdf` is older than `resume.html`, and when the sitemap date is stale.

If you changed the résumé, rebuild the PDF. The first command is needed only once per machine:

```bash
npx playwright install chromium
```

```bash
node scripts/build-resume-pdf.cjs
```

The PDF comes out as real, selectable text in one column, which is what applicant-tracking systems read best. Don't export it from Word or Canva; those tools often produce text in the wrong order.

On the publish day, set the same date in two places:
- `sitemap.xml`: `<lastmod>`
- `index.html`: `"dateModified"` in the structured data near the top

## Where things are

`index.html` has a comment above each section, such as `<!-- ===== PROGRAMS ... ===== -->`. Search for `=====` to jump between them. Each comment says how that section is meant to be laid out.

| What | Where |
|---|---|
| Headline numbers (42 events, 7,000+, 15, 8) | Hero `<dl class="stats">` |
| Partner and sponsor logos | `<div class="partners">`; image files in `logos/web/` |
| Recent highlights | `#now`, three cards |
| Programs with outcomes | `#work` |
| Year-by-year story | `#journey` |
| Roles | `#experience` |
| Awards and press | `#recognition` |
| Education, skills, travel | `#background` |
| Search and share text | `<title>`, `meta description`, `og:` tags and the JSON-LD block at the top |
| Short summary for AI search tools | `llms.txt` |

## When a number changes

Headline numbers appear in several places. Update all of them together:
- the hero numbers and the hero intro paragraph;
- `<meta name="description">` and `og:description`;
- `resume.html` and `resume.pdf` (rebuild the PDF);
- `llms.txt`;
- the share image `og-card.png`, which is a picture and has to be remade.

`scripts/check.cjs` warns if the hackathon count or the community size disagree between files.

## Common edits

**Add a Recently item.** Recently holds three cards, newest first. Replace the oldest one; don't add a fourth. The first card is the tall photo card (`card tall`), the second the wide photo card (`card feat`), and the third a text card.

**Add a program.** Copy an existing `<article class="card prog ...">`.
- Use `p-wide` for a flagship program with a photo; it spans the full width.
- Use `p-6` for a half-width card, and add them in pairs so rows stay even.
- Keep the outcome numbers in `<dl class="nums">`. They are what sponsors look for.

**Add a role.** Community roles go in the visible "Community leadership" card. Other roles go inside `<details class="more">`; update the count in its summary ("Show 9 more roles" and "Hide 9 roles").

**Add an award.** Put the most important award first: the first one is set larger. The logo goes in `logos/web/`; use `alt=""` on it, because the award name already says what it is.

**Add a logo.**
- Trim the image tight to the mark and save it at 56px tall as `logos/web/p-name.png`.
- Write the company name as its alt text.
- Shrink it before committing: run SVGs through `npx svgo --multipass` and check the result still has its `viewBox`; for PNGs, keep a 256-colour version only if it looks the same, including transparent edges.
- Note where it came from in `logos/SOURCES.md`.
- Program partners go in the top row (`ul.t1`). Past event sponsors, supporters and companies the owner has worked with go in the second row (`ul.t2`).

**Add a photo.**
- Self-host it in `photos/`. Save two sizes: 600px wide, and roughly 1200px wide named `@2x`.
- Use the `.webp` format.
- Remove location data from the image before you commit it.
- Always set `width`, `height` and a real `alt` that says who is shown and where.
- Event photos may also be linked directly from mlbangladesh.org (including its Supabase image host) or cedar-initiative.org. Those hosts are allowed in the Content-Security-Policy at the top of `index.html`. A photo from any other host is blocked until you add that host there, and `check.cjs` tells you when that happens.

## House rules

- **Hero photo:** the Washington, D.C. portrait stays the hero photo.
- **Email:** the only contact address on the site is shahriar@sarc.edu.bd.
- **Writing:**
  - Plain facts with real numbers.
  - No labels above headings, no "passionate", "leveraging" or "elevate" (except in the company name Elevate Pay), and no gradient text.
- **Dark mode:** colours are tokens at the top of the stylesheet, set once for light and twice for dark (the system setting and the toggle). Keep `--hair` visible against `--bg`; `--rule` is the stronger line for the Journey timeline, and `--chip` fills tag pills. The contact panel has its own deep-blue dark version. The résumé follows the same toggle on screen (dark surround, white paper); print and the PDF are always light.
- **Motion:**
  - The hero has one entrance, and its numbers count up to their real values (`js/motion.js`). As you scroll away, the portrait drifts up and the numbers follow more slowly.
  - Section headings rise out of a mask. Ledes, cards, logos and Journey years fade up in a short stagger, and travel stamps land with a small tilt. Each plays once (`js/reveal.js`). To reveal something new, add its selector to the `groups` list in that file. Nothing is hidden until the script runs, so the page is complete without JS.
  - On wide screens the three Recently cards arrive stacked like a deck and fan out into the grid as you scroll. The contact panel grows into place when it arrives.
  - With a mouse, a soft spotlight follows the pointer across whichever card it is on (`js/reveal.js`).
  - Photos open up as they scroll into view.
  - The Journey rail fills as you read.
  - The theme switch spreads from the toggle.
  - The character walks in, hops and swaps scenes in Journey (see below).
  - All of it is switched off for visitors who ask their device for reduced motion. Keep new motion to these patterns rather than inventing new ones.

## The character

The drawings of the owner are Notion-style illustrations made in Figma, one SVG per pose in `illustrations/evan/`. They are plain images, so you can swap one by replacing its file.

| Where | File |
|---|---|
| Recently (walks in with a step when it comes into view) | `evan-walk.svg` |
| Programs | `evan-present.svg` |
| Journey, one per year | `evan-j2020.svg` to `evan-j2026.svg` |
| Experience | `evan-laptop.svg` |
| Recognition (hops when it comes into view) | `evan-hop.svg` |
| Background | `evan-read.svg` |
| Contact (sways as the panel arrives, hops while you point at "Email me") | `evan-hello.svg`, `evan-hop.svg` |
| Footer | `evan-eat.svg` |
| 404 page | `evan-lost.svg` |

- **Journey:** `js/evan.js` shows the drawing for the year being read and puts its place under it. When you add a year, add `evan-jYEAR.svg` and a matching `<img data-y="YEAR">` inside `.frames` in `#journey`.
- **New drawings:** export the frame from Figma as SVG into `illustrations/evan/`, then run `node scripts/evan-svg.cjs`. It removes the white backdrop, crops to the drawing and sets the ink to the site's navy. Copy the size it prints into the `width` and `height` of the `<img>`.
- **Dark mode:** the same files are inverted with CSS, so there is nothing to export twice. The inversion is toned down slightly (`brightness(.86)`) so filled shapes don't glare.
- **Motion:** each drawing pops in once when it comes into view, then breathes slowly, and hops when you point at it. Journey scenes slide in from the direction you're scrolling. The arrivals are listed in `js/reveal.js`; the styles sit under "character motion" in `index.html`.
- **Reduced motion:** the drawings stay still.

## Deploying

GitHub Pages serves the `main` branch at msaevan.com (see `CNAME`). Work on a branch, check it locally, then merge to `main`.

To preview locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

Files listed in `_config.yml` under `exclude` are not published. These include this guide, `scripts/`, `PRODUCT.md` and the original logo downloads.
