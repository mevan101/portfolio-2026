# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People deciding whether to work with Shahriar Azad Evan. The owner chose no single priority audience, so the site serves all of them at once:
- partners and sponsors (Google for Developers, MLH, Kaggle, HerWILL, the EMK Center, embassies) deciding whether to back his next program;
- recruiters hiring for program or community manager roles;
- scholarship and fellowship panels;
- students looking for ML Bangladesh events.

Most arrive from a LinkedIn profile, an email signature or a résumé link, often on a phone, and spend under a minute.

## Product Purpose

A personal portfolio that also works as a résumé. It should show in seconds that he runs real, large, free tech programs across Bangladesh, prove it with numbers, photos and press, and lead to email or the PDF résumé. It succeeds when a visitor emails him or downloads the résumé.

## Positioning

He is a volunteer organizer who runs programs at national scale, in public and on the record, backed by international partners. Examples: 15 free hackathons in five cities in 2026, a 7,000+ member AI community, 42 events hosted since 2020, and national Kaggle competitions. A generic "community manager" page could not claim these specific programs, venues, partners and counts.

## Operating Context

- **Programs:**
  - hackathons in university halls (UIU, DIU, UITS, RUET, Rajshahi University, SEU, Bangladesh Agricultural University, the EMK Center, Asian University for Women);
  - Kaggle competitions;
  - Hacktoberfest editions in Dinajpur and Dhaka;
  - nonprofit drives (Cedar Initiative).
- **Path:** from Pirganj in Rangpur, to Dhaka, to Iowa (CCI scholarship), and back.
- **Tools:** Kaggle, Devpost, Luma, Bevy, Discord.

## Capabilities and Constraints

- **Stack:** static single-file HTML/CSS/vanilla JS on GitHub Pages, deployed from `main` (CNAME msaevan.com). There's no build step. Work happens on branch `redesign-2026-11`; nothing is deployed until the owner says "deploy".
- **Résumé:** `resume.html` (ATS single column) and `resume.pdf` must stay ATS-safe.
- **Search:** SEO and ATS readable. Keep JSON-LD Person/ProfilePage, the h-card, OG/Twitter cards, the sitemap, real text (not images of text) and a semantic heading order.
- **Security:** a CSP meta tag. Images may be hotlinked only from mlbangladesh.org, its Supabase image CDN, and cedar-initiative.org.
- **Accessibility:** support prefers-reduced-motion, light and dark mode, and 44px tap targets. No sideways scroll from 320 to 1920px.

## Brand Commitments

- **Name:** "Shahriar Azad Evan" (legal: Md Shahriar Azad Evan); "S. A. Evan" when space is short.
- **Contact:** email shahriar@sarc.edu.bd only. Never show his personal Gmail.
- **Socials:** linkedin.com/in/msaevan101, instagram.com/msaevan101, x.com/msaevan101, kaggle.com/msaevan, and Facebook.
- **Photos:** never use the photo of him holding a microphone while speaking. The hero portrait is the Washington, D.C. photo (sunglasses, monument and flags). Sticker-like cutouts have been rejected.
- **Owner feedback so far:**
  - He rejected random or rainbow colours as "AI-looking".
  - He found plain layouts "too basic".
  - He liked blue gradients, linear design elements and animated blob rings.
  - He is open to a new visual world.
  - Dec 2026: he asked for an illustrative design and picked the standard illustrated canon (warm off-white ground, black ink-line drawings, apricot #F4A261 and butter #F9D77E accents, friendly rounded type) over a film-billboard and a nakshi-kantha concept. Craft bar: Notion and Headspace. Built on branch `illustrated-2026-12`; the retro desktop stays live until he chooses.
  - Dec 2026, later: the owner found the warm illustrated look "not so nice" and asked for light blue gradients. The page moved to a sky palette on the same branch: #f6f9ff ground, white cards with soft blue shadows, navy ink #0f1b33, a #2f6feb → #4f9bff → #7b7ff0 gradient for the surname, stat numbers and accents, a frosted-glass rounded frame and thin orbit lines around the photo (the gradient arch ring was rejected as not nice), and the drawings recoloured to navy and blue. Dark mode is deep navy #0a1122.
  - Dec 2026, later still: the owner said the blue version "still feels like AI slop". Calmed with the taste skill's rules: no violet, no gradient type, no glass, no decoration around the photo, no pill eyebrows, a still partner row instead of a marquee, flat cards, the gradient kept only as the hero and contact grounds.
  - Illustrations live in `illustrations/` (7 SVGs drawn in Figma for this site, one per section, each used once). They always sit on a paper card, in both themes.
  - Dec 2026, critique pass: only two drawings stay on the page, Journey and Contact, because they show what a photo cannot. The other five were cut for fighting the real event photos (files kept in `illustrations/`). In dark mode the Journey drawing sits on the dark ground with inverted line work. No labels above headings. Partners are tiered, as the owner defined them: the partners are AppLink, HerWILL, Google for Developers, O’Reilly Media and DataCamp Donates (full tiles); every other logo is a company that sponsored at least one event (smaller row headed "Event sponsors"). Experience shows the community roles and folds the other nine behind a toggle.
  - Dec 2026, later: the owner said dark mode still had visibility problems, the character animations weren't good, and the site still looked "70% AI generated". Kept the owner's blue, and removed the template tells: no sky-gradient hero, no smiley logo (now a red dot and "Evan" in serif), no cursor glow on cards, no pill buttons, small corners. Added Instrument Serif for the name, headings and numbers, and the hero portrait as a captioned print. Dark mode is near-black `#0b0f17` with tokens only, and the drawings are recoloured inline instead of inverted. The drawings now sketch themselves in line by line instead of popping, walking and breathing. A warm ink-on-paper version (green links, red dot) was built and shown as an option.
- **Voice:** first person, plain, specific, no hype.

## Evidence on Hand

- **Facts and numbers:**
  - ML Bangladesh: 7,000+ members.
  - 15 hackathons in 2026 across five cities (owner update, Dec 2026; was 11).
  - 42 events hosted since 2020.
  - Cedar Initiative: 4,000+ people reached.
  - Build With Gemma: 268 registered, 82 teams, 42 universities, 47 projects.
  - ML Olympiad 2024: 353 entrants, 70 teams, 1,160 submissions.
  - Dhaka Breath Index: 72 entrants, 26 teams, 333 submissions.
  - Tech For Her: 12 teams.
- **Press:**
  - Dhaka Tribune (Oct 2026): Global Digital Forum delegation.
  - The Business Standard (Nov 2025): CICA.
  - The Daily Star and The Business Standard (Sep 2026): Tech For Her.
  - Google Developers Blog (2024): ML Olympiad.
- **Awards:**
  - CCI Scholar (2024–25).
  - Platinum Eagle Leadership Award.
  - 3rd Place, CICA AI Art Competition.
  - Dean's List.
  - Google Crowdsource Community Champion.
  - Awareness360 Star Fellow.
- **Photos:**
  - `hero-portrait-dc.webp` and its @2x version.
  - Hotlinked event photos from mlbangladesh.org and cedar-initiative.org: Hacktoberfest Dhaka group, Gemma, DIU, Tech For Her, CS Ed Week.
- **Absent, do not fabricate:**
  - testimonials or quotes;
  - any count not listed above.

- **Logos (added 2026-12):** official marks in `logos/` (sources in `logos/SOURCES.md`), web copies in `logos/web/`. Used only where the page already states the relationship (the partner wall also carries the sponsor marks ML Bangladesh publishes at mlbangladesh.org/partners): partner strip, award badges, press senders, education, travel flags, tools. YSALI, Freedom Fellows and Webflow logos are on file but not shown until the owner says what each was.

## Product Principles

1. Proof before adjectives: every claim carries a number, a venue or a source.
2. Real programs and real photographs lead. Decoration supports them and never replaces them.
3. Fast to scan in under a minute on a phone, and still readable as a résumé by machines.
4. Bangladesh is the home of the story. The scale is national and the partners are international.

## Accessibility & Inclusion

WCAG AA contrast in both themes, full keyboard access, reduced-motion parity, and semantic structure readable by screen readers and ATS parsers.
  - Dec 2026, character: the owner asked for Notion-style drawings that look like them in as many places as possible: eating, working on a laptop, walking, jumping. The drawings were made in Figma in the Notion/Notioly manner (profile heads, a solid black hair shape, wide black trousers, loose white shirt, wobbly ink; nothing copied) and kept to the owner's own guidance:
    - Likeness from their photos, with the hair averaged because it changes: medium-length, thick, straight to slightly wavy, swept forward with a fringe.
    - Look young: a faint hint of stubble at most, no heavy beard, no toothy grin. They are in their early twenties.
    - No star jumps or exaggerated poses; a small natural hop is the only jump.
    - 15 frames, one per section (see MAINTAINING.md). Replaces the earlier code-rigged character.
