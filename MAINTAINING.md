# Maintaining msaevan.com

This guide is for whoever updates the site. Everything is plain HTML in two files, `index.html` (the portfolio) and `resume.html` (the résumé). There is no build step, no CMS and no framework. Edit, check, push to `main`, and GitHub Pages publishes it within a minute or two.

## Current design: the map story (Dec 24, 2026)

The home page was rebuilt again on Dec 24, 2026, after a 3/10 rating ("looks generic, no wow or motion, photos don't impress"). The notes under "premium, photo-led" below are history.

- **The signature:** one dot map of Bangladesh, sticky beside the hero and the 2026 story (`.scene` > `.stage` + `.steps`).
  - Each `.step[data-c]` names a city. js/site.js lights that city as the step scrolls past: Rangpur (where it started), then Dhaka, Rajshahi, Mymensingh, Dinajpur and Chattogram.
  - The last step is the "15" total.
  - On phones the map is pinned at the top (38svh) and the text scrolls under it.
- **The maps:** dot grids built from Natural Earth data by scripts/gen-maps.mjs and inlined as single `<path>`s, so there are no images and no map library.
  - City and country positions come from real coordinates.
  - Only places named in the copy are marked.
  - If a city or country is added, add it in gen-maps.mjs and in the builder positions.
- **Story photos:** each city step opens one event photo beside its dot on the map (`.shot[data-c]`). On phones the same photo sits inline under the step text (`.inl`). The photos are in photos/story/, as 4:3 crops at 600 and 900px wide, taken from the ML Bangladesh and Cedar Initiative event pages. Set them in the `SH` list in the builder; the position is given as a % of the map, and the photo must stay off the city dots.
- **Reel ("From the floor, 2026"):** two rows of event photos that slide in opposite directions as the page scrolls (CSS view timeline). Without it, each row is a swipeable strip.
- **Programs:** an index of rows. On desktop, a row with `data-img` shows that photo next to the pointer (`.peek`). On touch, the photo shows inline (`.th`).
  - Photos are tinted ML Bangladesh blue (`.duo`), because the originals are ordinary phone shots. The tint lifts on hover in World.
- **World:** "Eight countries since 2022". Arcs draw from Dhaka once the map is in view. YSALI (Colombo) and the Global Digital Forum (Moscow) sit under it. The old "Recently" section lives here.
- **Journey:** a sideways track pinned while the page scrolls down (CSS view timeline, desktop only). Elsewhere, and under reduced motion, it is a swipeable row.
- **Motion:**
  - On load, the map dots sweep in from Dhaka and the cities pop in.
  - Numbers count up once (the real value is always in the HTML).
  - Nothing loops, and everything is off under reduced motion.
- **Look:** dark is the house look; light mode is complete too. Google Sans Flex only, and ML Bangladesh blue (#1a56c4 / #8ab0f5). Contact is a solid ML Bangladesh blue field with the Washington, D.C. portrait.
- **Scripts:** js/site.js (map story, counters, peek, arcs), plus the inline script (menu, theme, nav highlight, failed-photo handling).

## Current design: premium, photo-led (Dec 23, 2026 redesign)

The home page was rebuilt from scratch on Dec 23, 2026. Sections further down that describe the sketchbook look, graph paper, character drawings on the page, chapter openers, the walking guide, marquee bands, handwriting, motion v3 and the critique passes are history and no longer apply to index.html.

- **Look:**
  - Event photos run large: the Build With Gemma hall at UIU fills the first screen, and Build With AI runs edge to edge in Programs.
  - One typeface, Google Sans Flex. No serif or handwriting on the home page.
  - Cool near-white ground, ink text, hairline rules, no cards or shadows.
  - One colour, blue: `--accent` for links and the main button, `--field` for the closing Contact section. Dark mode has its own values.
- **Structure:** hero, partners, Programs, Recently, Journey, Experience, Recognition, Background, Contact.
  - Each section opens with a heading on the left and one plain line on the right (`.sh`). There are no labels or numbers above headings.
- **Programs layouts:** they vary on purpose. Gemma shows numbers only (its photo is the hero), Build With AI is full-bleed, Tech For Her has its photo beside the text, the two Kaggle competitions sit side by side, and Cedar Initiative has its photo on the left. Keep that variety when adding programs.
- **Motion:** the one authored moment is the hero: the name rises and the hall photo opens up. Further down, photos settle slightly as they scroll in (CSS view timelines).
  - Page-to-page view transitions and the circular theme switch stay.
  - Everything is off under reduced motion.
- **Scripts:** only the inline script at the end of index.html (menu, theme, nav highlight, hiding a failed event photo). js/sketch.js, evan.js, reveal.js, motion.js, fx.js and guide.js were removed, along with the Caveat font.
- **Hero photos:**
  - photos/gemma-hall-uiu-2026-*.webp is a tight 16:7 crop (1800px) of the ML Bangladesh event media original.
  - photos/build-with-ai-ruet-2026-*.webp is cropped to 16:9.
- **Critique round (Dec 23):** the hero photo is cropped tighter on the students (now 1800px max). Journey is a year grid (four across, 2026 spans two columns and has a blue rule). Contact shows the Washington, D.C. portrait (hero-portrait-dc.webp). Sponsor logos are capped at 118px wide, so wide wordmarks don't dominate. Section spacing is tighter.
- **Colour:** the blue is Machine Learning Bangladesh's own brand blue from mlbangladesh.org: #1a56c4 in light mode and #8ab0f5 in dark mode.
- **Résumé and 404 (Dec 23):** both use the same palette, Google Sans Flex and ML Bangladesh blue as the home page. The résumé shows on screen as a flat white sheet with a hairline border, no shadow. Its print styles, and so resume.pdf, keep the plain ATS-safe look: Arial with uppercase section rules, still 2 pages. Rebuild the PDF after any résumé change with `node scripts/build-resume-pdf.cjs`. The 404 page has no drawing (evan-lost.svg is kept but unused). Instrument Serif was removed from fonts/.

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
- **Look:** navy ink on a cool white page, Instrument Serif for the name, section headings and big numbers (`fonts/`), Google Sans Flex for everything else, one blue for links and the Journey rail, and a single red dot as the mark. The blue gradient appears once, on the contact panel. The hero portrait is a print with a caption. Corners are small (`--r`, `--r-s`) and buttons are not pills.
- **Colours and dark mode:** every colour is a token at the top of the stylesheet, set once for light and twice for dark (the system setting and the toggle). Components only use tokens, so never add a dark-only rule to a component; change the token instead. Keep `--hair` visible against `--bg`; `--rule` is the stronger line, `--chip` fills tags, `--tile` sits behind logos (light in both themes, so dark logos stay readable), and the `--panel-*` tokens colour the contact panel. The résumé and 404 page copy the same values. The résumé follows the toggle on screen (dark surround, white paper); print and the PDF are always light.
- **Motion:**
  - The hero has one entrance, written in plain CSS ("hero entrance" in `index.html`) so nothing waits on a script; its numbers count up to their real values (`js/motion.js`, no libraries). As you scroll away, the portrait drifts up and the numbers follow more slowly.
  - Section headings rise out of a mask. Ledes, cards, logos and Journey years fade up in a short stagger, and travel stamps land with a small tilt. Each plays once (`js/reveal.js`). To reveal something new, add its selector to the `groups` list in that file. Nothing is hidden until the script runs, so the page is complete without JS.
  - The contact panel grows into place when it arrives.
  - Photos settle (a slight zoom-out) as they scroll into view.
  - The Journey rail fills as you read.
  - The theme switch spreads from the toggle.
  - The drawings sketch themselves in (see below).
  - Avoid scroll-scrubbed effects that leave content tilted or faded while someone is reading it, and avoid animating clip-path on large images (it repaints every frame).
  - All of it is switched off for visitors who ask their device for reduced motion. Keep new motion to these patterns rather than inventing new ones.

## The character

The drawings of the owner are Notion-style illustrations made in Figma, one SVG per pose in `illustrations/evan/`. They are written in the page as plain images, so you can swap one by replacing its file; `js/sketch.js` then turns each into inline SVG as it nears the screen.

| Where | File |
|---|---|
| Recently | `evan-walk.svg` |
| Programs | `evan-present.svg` |
| Journey, one per year | `evan-j2020.svg` to `evan-j2026.svg` |
| Experience | `evan-laptop.svg` |
| Recognition | `evan-hop.svg` |
| Background | `evan-read.svg` |
| Contact (hops while you point at "Email me") | `evan-hello.svg`, `evan-hop.svg` |
| Footer | `evan-eat.svg` |
| 404 page | `evan-lost.svg` |

- **Journey:** `js/evan.js` shows the drawing for the year being read, sketches it in, and puts its place under it. When you add a year, add `evan-jYEAR.svg` and a matching `<img data-y="YEAR">` inside `.frames` in `#journey`.
- **New drawings:** export the frame from Figma as SVG into `illustrations/evan/`, then run `node scripts/evan-svg.cjs`. It removes the white backdrop, crops to the drawing and sets the ink to `#0f1b33`. Keep to the four colours the stylesheet recolours: `#0f1b33` and `white`, as fill or stroke. Copy the size it prints into the `width` and `height` of the `<img>`.
- **Colour:** once inline, ink takes `--line` and white takes `--sheet` (the paper behind the drawing), so dark mode redraws them in light ink with nothing exported twice. If the script can't run, the image is multiplied onto light pages and inverted on dark ones (`--evan-filter`).
- **Motion:** when a drawing comes into view its lines draw themselves in order and the ink fills settle in after (`js/sketch.js`; styles under "sketch-in" in `index.html`). Each Journey year sketches in as you reach it. With a mouse, pointing at a section drawing sketches it again. Nothing else moves them.
- **Reduced motion:** the drawings are inline and recoloured but simply there, with no drawing.

## Deploying

GitHub Pages serves the `main` branch at msaevan.com (see `CNAME`). Work on a branch, check it locally, then merge to `main`.

To preview locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

Files listed in `_config.yml` under `exclude` are not published. These include this guide, `scripts/`, `PRODUCT.md` and the original logo downloads.

## Sketchbook layer

A light notebook kit sits on top of the blue palette (CSS block "Sketchbook layer" at the end of the inline styles):

- Graph paper on `body` and `.s.tint` using the `--grid` token.
- Each section starts with `<p class="tag" aria-hidden="true"><i></i>NN · Name</p>`. Renumber the tags if you add or reorder sections.
- Highlight one word in a heading with `<span class="hl">`, coloured by the `--hl` token. Inside the contact panel it shows as a wavy red underline instead.
- Cards, buttons and the contact panel have an ink outline (`--edge`) and a hard offset shadow (`--drop`). The primary button's shadow is `--blue`.

## Screen sizes and speed

- **Tested sizes:** 320 to 2560 wide, plus landscape phones (740x360, 844x390). Nothing may scroll sideways at any of them.
- **Hero layout:** two columns from 700px up, so tablets and landscape phones keep the portrait beside the name. It stacks below 700px. Short landscape screens get a smaller portrait and name.
- **Big monitors:** from 1680px and 2200px the type and content width step up, rather than leaving a small column in the middle.
- **Speed:**
  - No JS libraries. All scripts are `defer`.
  - Logo PNGs are palette-quantized, and SVGs run through svgo.
  - The Hacktoberfest photo is self-hosted at 800 and 1280px (`photos/`).
  - Supabase photos get a 560px `srcset` variant.

## Modern platform layer

Everything here is an enhancement. A browser without a feature gets the plain version, so nothing depends on it. The CSS sits at the end of the styles in `index.html`, under "modern platform layer".

- **Page-to-page view transitions:**
  - Home, résumé and 404 cross-fade (`@view-transition`).
  - The name carries from the hero to the résumé heading when it is on screen (`pageswap`/`pagereveal` in the head script).
  - Arriving through a transition skips the hero entrance (`.vt-in`).
  - The theme switch uses a typed transition (`types:['theme']`), so the two never mix.
- **Speculation rules:** hovering a link to the résumé prerenders it, and the résumé does the same for the home page.
- **Nav underline:**
  - One underline glides to the section in view and follows the pointer (CSS anchor positioning).
  - Without anchor positioning, each link keeps its own underline.
- **Header hairline:** a scroll-state container query shows it once the header is stuck. The IntersectionObserver runs only where that query isn't supported.
- **Mobile menu:** animates in and out of `display:none` (`@starting-style`, `allow-discrete`).
- **Highlighters:** each one swipes across its heading after the heading rises.
- **Reader preferences:**
  - `prefers-contrast: more`: stronger ink, firmer lines, no graph paper.
  - `prefers-reduced-transparency`: a solid header.
  - `forced-colors`: system colours, outlines kept, decoration dropped.
  - Reduced motion turns off every transition above.

## Avatar, motion v3 and SEO

- **Site icon:**
  - An anime-style drawing of Evan is used only as the site icon: the browser tab, the phone home screen and the small picture search engines show beside the site.
  - The files are `favicon.ico`, `favicon-96.png`, `icon-192.png`, `icon-512.png` and `apple-touch-icon.png`.
  - The source is `illustrations/icon-source/avatar-anime.webp`.
  - Evan's call: do not put it on the page, on his photos or on the share card (`og-card.png`).
- **Motion v3:** styles are under "motion system v3" in `index.html`; pointer effects and loops are in `js/fx.js`.
  - Springs use `--spring`, a CSS `linear()` curve. Travel uses `--glide`.
  - Section headings rise word by word. `js/reveal.js` splits them at runtime, so the HTML stays plain text for search engines.
  - On screens 1100px and wider, Programs pin and stack as you scroll (a scroll-driven view timeline). Each card settles back as the next arrives. Smaller screens keep the grid.
  - The past-sponsor logos and the contact band loop seamlessly. Their copies are `aria-hidden`.
  - The hero polaroid tilts toward the pointer, primary buttons lean toward it, and cards carry a light under it. These run only with a mouse, and the movement is off under reduced motion.
- **SEO:**
  - When a fact changes, update the JSON-LD graph in the head of `index.html` along with the page copy: the Person, the two organizations and the programs `ItemList`.
  - Bump `dateModified` and the `sitemap.xml` `lastmod`.
  - The meta description stays under 160 characters.

## Critique pass (Dec 2026)

- **Cards:** a light 3px ink shadow that lifts to 7px under the pointer. Only the pinned Programs cards keep a 5px shadow.
- **Tinted sections:** they arrive as a sheet that slides up with rounded top corners and widens to the edges. This is the `.s.tint::before` scroll-driven animation.
- **Bands:** the places band between Programs and Journey, and the contact band, move with the scroll rather than on a timer. Both use the `--band` view timeline. Without scroll timelines the contact band loops on a timer.
- **Places band:** lists only places that appear in the page's own copy. Keep it that way.
- **Journey:** each year's card comes into focus as it reaches the middle of the screen, and its year dot fills as you pass it. Where scroll timelines are missing, `js/reveal.js` falls back to the slide-in.
- **Hero:** the name drifts up and fades as you scroll away, alongside the portrait and the numbers.
- **Partners row order:** Google for Developers, O’Reilly Media, AppLink, HerWILL, DataCamp Donates.

## Critique pass 2 (Dec 2026)

- **Footer sign-off:** a large "Evan." in the serif rises out of the bottom edge of the page. It is decorative (`aria-hidden`) and clipped only at the bottom.
- **Live dot:** roles whose dates run to "Present" show a blue dot. Wrap the word in `<span class="live">` when you add a current role, and remove the span when a role ends.
- **Experience:** each role settles in as it scrolls into view. Awards and press rows do the same.
- **Recognition:** the press column stays in view (sticky) on screens 1000px and wider.
- **Hover details:** press headlines get a highlighter sweep, award logos tilt, and travel stamps straighten.

## The experience layer (Dec 2026)

- **Chapters:** each main section opens with `.chap`, a screen of its own holding the real `<h2>`, a big outlined chapter number and a handwritten kicker (`.ck`).
  - On wide screens the title holds while you scroll, then lifts away. On phones the chapter is a shorter static screen.
  - Kickers must stay true to the section's content. If a section's facts change, update its kicker.
  - The old small section labels ("03 · Journey") are gone; the chapter number replaces them.
- **Hero cue:** "scroll to begin" with a dripping line. It fades as soon as you scroll and is hidden below 980px.
- **The guide (`js/guide.js`):** a small walking drawing of Evan moves along the bottom edge as you scroll. It bobs while you scroll, turns around when you scroll up, and passes a numbered tick for each chapter.
  - It only shows on screens 1000px and wider with a mouse.
  - It is decorative (`aria-hidden`) and hidden in print and forced-colors mode.
