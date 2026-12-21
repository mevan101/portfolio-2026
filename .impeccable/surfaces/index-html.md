---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

Scope: msaevan.com home page (index.html). Mode: experience.
Audience: partners, recruiters, panels and students together. Action: email shahriar@sarc.edu.bd or download the résumé.

## Direction contract
THESIS: The owner asked for an illustrative design (Dec 2026) and picked the standard illustrated canon over two bolder concepts. The page reads like a friendly, well-made product site: one ink-line drawing per section, generous paper space, plain first-person copy. The retro desktop (branch redesign-2026-11) is the previous direction.
OWN-WORLD: Light blue, kept quiet. Ground #f7faff; the light blue gradient (#dce9ff → #e9f1ff → page) is a ground only: behind the hero and in the contact panel, plus the thin scroll bar and journey rail. One blue #1f5bd6 for links, the main button and the 2026 year. Navy ink #0f1b33. White cards with a #dde6f3 hairline and no shadow, 20px radius. Drawings on flat pale-blue panels. Dark mode: navy #0b1324 with a deep-blue hero ground. Google Sans Flex only. Banned after the owner called it AI slop (Dec 2026): violet or lilac, gradient text, glass/backdrop blur on content, orbit rings, sparkles, glow blobs, floating badges, pill eyebrows with dots, gradient-topped stat cards, logo marquees.
STORY: A real organizer at national scale. Proof is in the stats row, the program cards with outcome numbers, and the press list.
FIRST VIEWPORT: Name in ink, role, pitch, a solid blue "Email me" and a white résumé button, one plain line on availability. The D.C. photo plain with a 28px radius, no frame. A row of four figures under a hairline (42 events, 7,000+ members, 15 hackathons in 2026, 8 countries). The whole hero fits one 1440x900 screen.
FORM: owner-picked canon ("Standard illustrated"); craft bar Notion + Headspace.
SIGNATURE: The hero enters once (name lines rise, the blob springs, sparkles pop). On scroll, drawings settle into place and the Journey rail fills, both native CSS scroll-driven. No looping motion; no per-section text reveals.

CRITIQUE PASS (Dec 2026, 16/24): drawings cut to Journey and Contact; kicker labels removed; one primary button colour (navy, var(--btn)); the Hacktoberfest group photo lives in Recently's wide card, not as an unlabeled band; Programs use equal halves; partner wall tiered (partners: AppLink, HerWILL, Google for Developers, O’Reilly Media, DataCamp Donates; everyone else is an event sponsor); nine roles folded in a <details>; Qatar listed once.

MOTION PASS (Dec 2026): hero entrance (plain CSS since the Dec 2026 speed pass; GSAP removed) is the one authored moment. Scroll: photos settle (the inset open-up and the Recently deck were removed: clip-path repaints, and the deck left cards tilted while being read) (CSS view timelines, `scale` so hover `transform` still works); Journey rail fills. Theme switch spreads as a circle from the toggle (View Transitions). Nav underlines the section in view. Folded roles expand smoothly where `interpolate-size` exists. All off under reduced motion. Recently leads with the YSALI jump photo (self-hosted in photos/).
