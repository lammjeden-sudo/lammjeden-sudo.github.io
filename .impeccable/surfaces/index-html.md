---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["ueber-uns.html","angebote.html","dialog.html","neues-zuhause.html","kontakt.html"]
---

# Surface: Startseite + alle Unterseiten (ayasofya-hildesheim)

Scope: index.html (Persuade) and the site's subpages that inherit the same world. Audience: congregation members and guests with equal weight. Job: see today's prayer times instantly; guests understand who the congregation is and how to visit. Constraints: static HTML, prayer times live from the IGMG endpoint, no external fonts at runtime (self-hosted only), yellow `.todo` marks stay, no draft banner, no hero buttons, photo slots reserved for the congregation's own pictures.

## Direction contract

THESIS: The site is the tear-off prayer calendar (takvim yaprağı) that hangs in every Turkish kitchen: today's sheet is the homepage. It refuses the category default of green, gold, arabesque pattern and a dome photo under a centred headline.

OWN-WORLD: Thin, near-neutral newsprint sheet (#f1f1ee; moved off the warmer #f3f1ec because it read as the cream AI default) on a dark wall (#262523), black ink (#141414), calendar red (#c3132e) for the day numeral, Sundays/feast days and the next prayer, a second print blue (#1c4a8a) for congregation notices. Bold condensed grotesque numerals (self-hosted Barlow Condensed) over a plain Barlow text face. Black hairline rules and ruled tables, perforated/torn top edges, stacked sheet edges, taped photographs pinned beside the calendar. Square corners, no cards, no pills, no gradients.

STORY: A member reads today's six times and the countdown to the next prayer within one second. A guest reads the back of the sheet: oldest mosque in Hildesheim, sermon in three languages, open door, how to visit. Further down: the Friday sheet, upcoming sheets (announcements), the month as a full takvim table, photo wall, the congregation index, address.

FIRST VIEWPORT: Dark wall. Full-width paper band "Gebetszeiten heute" (user replaced the tear-off sheet with this day line): weekday/date and Hijri date in the header over a red rule; the six prayer times placed at their real positions on a horizontal line from morning to night, ink progress up to a red now-dot, the next prayer in red, a footer line with "Jetzt", the next prayer and a live countdown; vertical below 960px. Under the band: headline and two short paragraphs left, two peek sheets right (Freitagsgebet 12:30, next date). No buttons; navigation and in-text links only.

FORM: IMPECCABLE'S PICK (grounded candidate 1 of 7), takvim yaprağı. seed:b1168dca8eebcd6c. Signature interaction: the now-dot travels along the day line with the clock (the original tear-off sheet was replaced at the user's request).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
