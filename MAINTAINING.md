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
- Note where it came from in `logos/SOURCES.md`.
- Program partners go in the top row (`ul.t1`) and event sponsors in the second row (`ul.t2`).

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
- **Motion:**
  - The hero has one entrance.
  - Photos open up as they scroll into view.
  - The Journey rail fills as you read.
  - The theme switch spreads from the toggle.
  - The character walks, waves and jumps (see below).
  - All of it is switched off for visitors who ask their device for reduced motion. Don't add more.

## The character

The little drawn character in Journey, Contact and the 404 page is an original line drawing of the owner. It lives in `js/buddy.js` as SVG built in code, with joints at the hips, knees, shoulders and elbows.

- **Journey (`data-buddy="journey"`):**
  - The scenery has one scene per year, 280 units apart, in this order: Pirganj home, college, Dhaka, community meetup, the flight, Iowa, hack day.
  - The character walks while the page scrolls, turns around when you scroll back up, and the caption shows the year in view.
  - When you add a year to the Journey list, add a scene for it in `scenery()` (copy one of the `<g transform="translate(...)">` blocks and move it 280 further right).
- **Contact (`data-buddy="contact"`):** waves every few seconds. It does the split jump when the card comes into view, when you hover or focus "Email me", or when you tap the character.
- **404 page (`data-buddy="lost"`):** looks around.
- **Colours:** come from `--bl` (lines), `--bf` (fills), `--bh` (hair and shorts) and `--ba` (blue accent) in `index.html`, with dark-mode values beside the other dark colours.
- **Fallback:** without JavaScript, the old drawings in `illustrations/` show instead.
- **Reduced motion:** the character stands still.

## Deploying

GitHub Pages serves the `main` branch at msaevan.com (see `CNAME`). Work on a branch, check it locally, then merge to `main`.

To preview locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

Files listed in `_config.yml` under `exclude` are not published. These include this guide, `scripts/`, `PRODUCT.md` and the original logo downloads.
