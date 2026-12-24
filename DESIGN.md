# Design system: msaevan.com (Dec 24, 2026)

The work drawn as data. A dot map of Bangladesh carries the story of where the hackathons ran, and a world dot map shows the eight countries. One sans, dark by default, ML Bangladesh blue. Photos are small and tinted blue; they support the story but never lead it.

Dark tokens: --bg #0a0c0f, --ink #eef1f4, --ink-2 #b4bdc7, --ink-3 #8a949f, --rule #1f252b, --dot #262d35, --lit #8ab0f5. Light tokens: --bg #f3f4f6, --ink #0c0f13, --dot #c9cfd6, --lit #1a56c4. The Contact field is #1a56c4 in both modes.

## Colour
| Token | Light | Dark | Use |
|---|---|---|---|
| --bg | #f6f7f8 | #0d1012 | page ground |
| --bg-2 | #eceef0 | #15191c | hover fills |
| --ink | #0e1116 | #eef1f3 | text, strong rules |
| --ink-2 | #3a424e | #bcc4cc | body copy |
| --ink-3 | #5c6573 | #8f99a3 | meta, captions, labels |
| --rule | #d9dde2 | #252b30 | hairlines |
| --accent / --btn | #1a56c4 | #8ab0f5 | links, main button |
| --field | #0d2a63 | #0f2150 | closing Contact section and footer |
| --on-field | #f1f5ff | #eef3ff | text on the field |

Colour strategy: restrained ground with one committed colour, Machine Learning Bangladesh brand blue (#1a56c4 light, #8ab0f5 dark, taken from mlbangladesh.org). The blue owns the whole closing field rather than being scattered as accents.

## Type
- **Font:** Google Sans Flex (variable, wght 1–1000), self-hosted.
- **Body:** 17px/1.6, weight 400.
- **Headings:** weight about 620 with tight tracking (-.025em to -.05em).
- **Sizes:**
  - Name (h1): up to 6rem.
  - Section h2: up to 4rem.
  - Contact h2: up to 6rem.
- **Figures:** tabular numerals.

## Layout
- **Width and spacing:**
  - Max width 1320px (1480px at 1700px and wider).
  - Gutter: clamp(20px, 4vw, 56px).
  - Section spacing: clamp(104px, 13vw, 184px).
- **Section head:** a 5/7 grid with the heading on the left and one plain line on the right.
- **Lists:** rows separated by hairlines, each list headed by a short label over a 1px ink rule.
- **Photos:**
  - Square corners on a --ph placeholder ground.
  - The hero is full-bleed 16:7 (4:3 on tablets and phones).

## Components
- **Buttons:**
  - Pill-shaped, 52px tall.
  - The primary is blue and the secondary is outlined.
  - In Contact the primary flips to light on blue.
- **Nav:** sticky and blurred. The section in view gets a 1.5px underline.
- **Logos:** keep their own colours. Sponsors are greyscale at 78% opacity and turn full colour on hover. In dark mode logos sit on light tiles.

## Motion
- **Hero:** the one authored moment. The name and pitch rise, and the photo opens with a clip-path inset and a scale settle (expo-out, about 1.3s).
- **Scrolling:** photos settle from 1.07 scale as they scroll in.
- **Transitions:** cross-document view transitions, and a circular reveal for the theme switch.
- **Reduced motion:** turns all of it off.

## Never
Graph paper, character drawings in page content, marquees, handwriting fonts, highlighter marks, section numbers or eyebrow labels, hard offset shadows, cards in grids, gradient text, glow.
