---
name: Ayasofya Moschee Hildesheim
description: Newsprint and calendar print on a dark wall; the homepage opens on today's prayers as a day line.
colors:
  wall: "#262523"
  wall-2: "#31302d"
  wall-text: "#f1f1ee"
  wall-muted: "#c6c5bf"
  paper: "#f1f1ee"
  paper-2: "#e4e4df"
  paper-3: "#d3d3cc"
  ink: "#141414"
  ink-2: "#4a4741"
  ink-3: "#6d685f"
  red: "#c3132e"
  blue: "#1c4a8a"
  focus: "#e8364f"
  todo: "#ffe866"
typography:
  display-numeral:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(9rem, 34vw, 13.5rem)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  clock-numeral:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(6.5rem, 17vw, 11.5rem)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline-display:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  date-numeral:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 800
    lineHeight: 0.85
    fontFeature: "tnum"
  time:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.05
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, Roboto Condensed, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.05em"
  lead:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  arabic:
    fontFamily: "Segoe UI, Geeza Pro, Noto Naskh Arabic, Arial, sans-serif"
    fontWeight: 700
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(4rem, 9vw, 7.5rem)"
  max: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
  button-copy:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.1rem 0.55rem"
  button-copy-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input-field:
    backgroundColor: "#fbfaf7"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.8rem"
  dayline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.35rem clamp(1.25rem, 3vw, 2.25rem) 1.2rem"
  dayline-time:
    textColor: "{colors.ink}"
    typography: "{typography.time}"
  dayline-time-past:
    textColor: "{colors.ink-3}"
  dayline-time-next:
    textColor: "{colors.red}"
  peek-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.15rem 1rem 1rem"
    width: "14.5rem"
  month-row-today:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
  note:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.25rem"
  photo-slot-wall:
    backgroundColor: "{colors.wall-2}"
    textColor: "{colors.wall-muted}"
    rounded: "{rounded.none}"
  photo-slot-paper:
    backgroundColor: "{colors.paper-3}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
  nav-link:
    textColor: "{colors.wall-muted}"
    typography: "{typography.label}"
    padding: "0.35rem 0"
  nav-link-current:
    textColor: "{colors.wall-text}"
  site-footer:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.wall-muted}"
  todo-mark:
    backgroundColor: "{colors.todo}"
    textColor: "{colors.ink}"
---

# Design System: Ayasofya Moschee Hildesheim

## Overview

**Creative North Star: "Today's Sheet on the Kitchen Wall"**

The site is the tear-off prayer calendar (takvim yaprağı) that hangs in Turkish kitchens, printed on thin near-neutral newsprint and pinned to a dark wall. The homepage opens on a paper band showing today's prayers as a day line: the six times sit at their real positions between morning and night, a red dot marks the present moment, the day so far is drawn in solid ink, and the next prayer is printed in red with a live countdown. (It replaced the original tear-off sheet at the user's request.) Everything else is a sheet of the same calendar press (peek sheets, the Friday sheet, the month table, upcoming dates) or plain ruled text on paper.

Density is that of a printed calendar: black hairline rules and heavy rule heads do the structuring work that boxes and cards do on other sites. Type is a bold condensed grotesque for every number, heading and label, over a plain grotesque text face; the numbers are the loudest thing on every page. Colour is ink on paper with two print colours: calendar red for the day, Sundays and the next prayer, and a second print blue for the congregation's own board and notices. The dark wall frames the paper; it is never a surface for content blocks of its own other than the hero, page heads, the photo wall and the footer.

The world explicitly refuses the category default of green and gold, arabesque patterns, and a dome photograph under a centred headline. Photo slots are reserved for the congregation's own pictures, taped to the wall; they are never filled with stock images of other mosques.

**Key Characteristics:**
- Newsprint paper (#f1f1ee) on a dark wall (#262523); black ink; calendar red and print blue as the only colours.
- Barlow Condensed (500/700/800) for numerals, headings and labels; Barlow (400/600) for text. Both self-hosted.
- Structure by rules: 4px rule heads, 2px table and list borders, 1px hairlines between rows.
- Square corners everywhere; the only circles are the day line's now-dot and its legend mark.
- Paper objects cast soft drop shadows onto the wall; nothing on paper is lifted.
- No entrance animation; the only movement is the now-dot advancing along the day line.

## Colors

Ink on newsprint with two print colours, set against a dark wall.

### Primary
- **Calendar Red** (`red`): the day numeral on today's sheet, the red rule under every sheet header, the next-prayer cell (filled red, paper text), the live countdown, the date numerals in upcoming dates and on peek sheets, the Friday clock, the year numerals in the chronicle, the current step, today's row in the month table (filled) and Sundays in it, the current-page underline in the navigation, the square marker before "Spenden", the 6px top border of the footer, link underlines on paper, and the hover colour of links and buttons on paper. Never set as text on the wall (2.5:1); on the wall it appears only as rules and marks.

### Secondary
- **Print Blue** (`blue`): the congregation's own voice. The category word under the date in upcoming dates, and Fridays in the month table. Not used for links or buttons.

### Tertiary
- **Proof Yellow** (`todo`): only for `mark.todo`, facts not yet confirmed by the mosque board. It is switched on globally by `markTodos: true` in `assets/js/config.js` and paints a flat yellow highlight with a 2px yellow spread and a help cursor. It stays until the board confirms the fact. It is a working mark, not a decorative colour.
- **Signal Red** (`focus`): the 3px focus outline everywhere and the link underline on the wall. A brighter red than Calendar Red so the ring reads on both paper and wall.

### Neutral
- **Newsprint** (`paper`): the sheet, the page body, peek sheets. Deliberately near-neutral; the warmer #f3f1ec was rejected as the cream default.
- **Second Sheet** (`paper-2`): alternating sections (`section-alt`), figcaption ground on paper.
- **Third Sheet** (`paper-3`): the deepest stacked edge, perforation dots, the hairline between month-table rows and plain-table rows, photo slots on paper, the empty progress track.
- **Ink** (`ink`): text, all structural rules, the primary button.
- **Ink Grey** (`ink-2`): secondary text, Turkish sublabels, captions, list body copy (8.2:1 on paper).
- **Faded Ink** (`ink-3`): prayer times already past and their ticks, upcoming step numerals. Reserved for large or bold type (4.9:1 on paper).
- **Wall** (`wall`): header, hero, page heads, photo wall section, footer; the root background.
- **Wall Shadow** (`wall-2`): photo slots and their captions on the wall, divider lines in the mobile menu and footer base.
- **Wall Text** (`wall-text`) and **Wall Grey** (`wall-muted`): headings and body copy on the wall (13.5:1 and 8.9:1).

### Named Rules
**The Two Print Colours Rule.** The palette is ink plus red plus blue, as a calendar press would have it. Red marks time (today, the next prayer, Sundays, dates); blue marks the congregation (its board, its notices, Fridays). No third hue enters, and no tint, gradient or transparency of either is used as a surface.

**The Yellow Means Unconfirmed Rule.** Yellow appears only on `mark.todo`. Any unconfirmed fact is wrapped in it; nothing else may be yellow, so the board can see at a glance what is still open.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, Roboto Condensed, sans-serif), self-hosted at 500, 700, 800.
**Body Font:** Barlow (with Segoe UI, system-ui, sans-serif), self-hosted at 400 and 600, roman and italic.
**Arabic:** system stack (Segoe UI, Geeza Pro, Noto Naskh Arabic, Arial), set on any `[lang="ar"]`.

**Character:** The condensed grotesque is the calendar printer's numeral face: tall, heavy and tabular, so times line up and the day number can fill the sheet. The plain Barlow text face sits underneath it like the small print on the back of a sheet.

### Hierarchy
- **Clock numeral** (800, clamp 6.5rem to 11.5rem, line-height 0.82): the Friday prayer time.
- **Headline display / h1** (800, clamp 3rem to 5.5rem, line-height 1; hero h1 clamp 2.9rem to 5rem at 0.95): page heads on the wall, max 11 to 14em wide, balanced.
- **Headline / h2** (800, clamp 2.25rem to 3.6rem): section heads, always under a rule. In split layouts h2 drops to clamp 2rem to 2.9rem.
- **Title / h3** (700, 1.7rem, 1.1; 1.45rem in chronicle and steps): list item heads.
- **Date numeral** (800, 3.6rem, 0.85, red, tabular): upcoming-date day numbers and the big figure on peek sheets (2.8rem under 520px).
- **Time** (800, clamp 1.9rem to 2.4rem, tabular; 1.9rem in the vertical day line): prayer times on the day line.
- **Label** (Barlow Condensed 700, 0.9rem to 1.2rem, uppercase, 0.03em to 0.06em tracking): sheet headers, navigation, column heads, form labels, definition terms, buttons, roles.
- **Lead** (400, 1.3rem, 1.55): the paragraph under a page head, max 34 to 40em.
- **Body** (400, 1.125rem, 1.6): running text, max 68ch.
- **Small** (400, 0.95rem): sources, captions, form hints.

### Named Rules
**The Numbers Are the Headline Rule.** On any calendar surface the numeral outranks the words: the day, the next time, the Friday clock and the dates are set larger than any heading beside them, in Barlow Condensed with tabular figures.

**The Bilingual Line Rule.** German leads, Turkish follows on the same line or directly under it in Ink Grey and lighter weight (Samstag Cumartesi, Morgen İmsak). Arabic is set in its own system face with `dir="rtl"`, never in Barlow.

## Layout

A centred container (max 1240px, gutter clamp 1.25rem to 3rem) carries every page. Sections are separated by large vertical space (clamp 4rem to 7.5rem); consecutive paper sections of the same ground collapse their top padding so the rule head does the separating.

- **Hero:** the day-line band runs the full container width first; under it a two-column intro (headline and copy left, peek sheets right), stacking at 900px. The day line turns vertical at 960px.
- **Rule head:** a 4px ink rule, then the h2 and an optional one-line description in Ink Grey on the same baseline, wrapping under it on narrow widths.
- **Split:** 4/8 columns, the left a 4px-ruled heading, the right body text and lists. One column at 860px.
- **Friday:** 5/7 columns, clock left, text and the three-language strip right. One column at 860px.
- **Photo wall:** 12-column grid with spans of 7/5, 5/7, 4 and 6; one tile of each pair drops down by clamp 2rem to 5rem so the photographs read as pinned, not tiled. Full width under 760px.
- **Home order:** the day line with hero copy, Friday sheet, upcoming dates, the month table, the photo wall, the congregation index. The month table sits above the photo wall.
- **Breakpoints:** 1060px (navigation collapses to a menu button), 900px (hero stacks), 860px (split, Friday, people to two, footer to two), 760px (photo wall, index list, two-column ruled lists stack), 640px (form rows, plain table to stacked rows), 560px (people to one), 520px (times grid to 3x2, peek sheets side by side at half width, tighter month table, footer to one), 420px (place name beside the brand hides).

## Elevation & Depth

Depth is physical: paper objects hanging on a wall cast soft shadows onto it, and stacked sheets show their edges. Nothing printed on the paper is lifted; inside a sheet or a paper section everything is flat and structured by rules.

### Shadow Vocabulary
- **Band hang** (`filter: drop-shadow(0 28px 32px rgba(0,0,0,.45)) drop-shadow(0 2px 3px rgba(0,0,0,.35))`): the day-line band on the wall.
- **Peek sheet** (`filter: drop-shadow(0 14px 16px rgba(0,0,0,.4))`): each torn-off sheet in the hero intro.
- **Taped photo** (`box-shadow: 0 18px 26px -14px rgba(0,0,0,.7)`): photo slots on the wall only; removed on paper.
- **Stacked edges:** not shadows but solid bands: 0.4rem of Third Sheet under the day-line band, 0.3rem under each peek sheet.

### Named Rules
**The Only On The Wall Rule.** Shadows exist only where paper hangs on the wall (the day-line band, peek sheets, taped photos). A shadow on a paper ground, or on an element inside a sheet, is a card and is wrong.

## Shapes

Square corners throughout (0px). Inputs set `border-radius: 0` explicitly. The only circles are the day line's now-dot and its legend mark; the perforation on peek sheets is a row of 1.3px dots drawn with a repeating radial gradient on 8px spacing, the one place a gradient appears, and it draws a printed mark, not a surface.

Lines carry the structure: a 4px ink rule opens each section head, split head, Friday column, the month table and the bank block; 2px ink rules bound lists, tables and notes; 1px ink hairlines separate rows; 1px Third Sheet hairlines separate dense table rows. The day-line header carries a 3px red rule, peek-sheet headers a 2px red rule. Peek sheets sit at a slight angle (-1deg and 1.5deg, the second offset 2rem down) like sheets torn off a calendar. Tape strips are 5.5rem by 1.5rem translucent rectangles at -2deg.

## Components

### The Day Line (signature)
Today's prayers on a paper band across the hero, replacing the original tear-off sheet (user decision).
- **Header:** "Gebetszeiten heute" (h2) left; weekday and date as an uppercase label right, the Hijri date after it in Ink Grey; a 3px red rule under both.
- **Track (desktop, over 960px):** a 2px Third Sheet line across the band; the six marks sit at their real time positions between 40 minutes before the morning prayer and 40 minutes after the night prayer. Each mark: time above (Barlow Condensed 800), a 3px ink tick crossing the line, German name (uppercase label) and Turkish name below. The day so far is drawn as a 4px ink line up to the now-dot (1.05rem Calendar Red circle with a paper ring).
- **States:** past times and ticks in Faded Ink; the next prayer's time, name and a taller 5px tick in Calendar Red; sunrise lighter and with a short tick because it is not a prayer; loading shows "–:–" in Third Sheet with the dot hidden.
- **Vertical (960px and under):** the same marks as rows (time right-aligned, a horizontal tick on a vertical line, names on one line); the now-dot and the ink progress are interpolated between the rows.
- **Footer line:** a red legend dot with "Jetzt HH:MM", "Nächstes Gebet: … um …" and the live countdown in red.
- **Error state:** a 2px red-bordered box with the IGMG link and an ink "Erneut laden" button.

### Peek Sheets
Two torn-off sheets in the hero copy column: Friday (header "Freitag · Cuma", big red time, one line of text) and the next upcoming date (weekday and month in the header, the red day numeral, the title). 14.5rem wide, perforated top, 2px red header rule, a Third Sheet edge under each, angled and stepped. Hover turns the header red. They are links, not buttons.

### Upcoming Dates
A ruled list: a 6.5rem date column (red date numeral, month and year as an uppercase label, and the category word in Print Blue under it) beside the h3 and body text. The category word lives only in the date column, as on a calendar sheet; it never sits above a heading.

### Month Table
A full takvim table under a 4px ink rule: weekday and day in the first column (Barlow Condensed 700), six times right-aligned and tabular. Fridays have a blue first cell, Sundays a red first cell, today's row is filled Calendar Red. Column heads are uppercase labels with Turkish names in small Ink Grey text (hidden under 520px). The wrapper scrolls horizontally if needed.

### Ruled Lists, Chronicle, Steps
- **Ruled list:** 2px ink top rule, 1px hairline under each item, h3 then Ink Grey text, optional meta line with an uppercase label. A two-column variant runs the rule across each pair.
- **Chronicle (years):** an 8.5rem column with the year in red Barlow Condensed 800 at 2rem beside the entry.
- **Steps:** numbered ordered list with the counter at 3.2rem in Faded Ink (done: Ink; now: Calendar Red) and a small uppercase state word after the heading.

### Photo Slots
A figure with a tape strip at top centre, an aspect-ratio frame (`--ratio`, default 4/3) and a caption bar. On the wall: Wall Shadow ground, Wall Grey caption, taped-photo shadow. On paper: Third Sheet ground, Second Sheet caption, no shadow, whiter tape. An empty slot shows "Foto folgt" as an uppercase label bottom-left and collapses to a 12rem minimum height instead of holding its full aspect ratio.

### Notes
A full 2px ink frame (red variant for warnings), no fill, no side bar, padding 1.1rem 1.25rem. Used for practical hints, the donation receipt line and the legal-sample warning.

### Buttons
- **Shape:** square (0px), no border.
- **Primary:** Ink ground, Newsprint text, Barlow Condensed 700 at 1.2rem uppercase with 0.05em tracking, padding 0.8rem 1.4rem. Used only to submit forms ("E-Mail vorbereiten") and to retry loading.
- **Hover:** ground turns Calendar Red. **Focus:** the global 3px Signal Red outline at 3px offset.
- **Copy button:** a small outlined label (1px ink, 0.9rem uppercase) beside bank details; fills ink on hover; text swaps to "Kopiert" for 1.6s.

### Inputs / Fields
- **Style:** a near-white field (#fbfaf7) with a 1px warm grey border (#8f897d), square, padding 0.7rem 0.8rem, body type at 1.05rem. Labels above in Barlow Condensed 700 uppercase.
- **Focus:** 3px Signal Red outline at 0 offset, border turns Ink.
- **Checkbox:** native, accent Calendar Red, label in body type. Forms are mailto only; a 2px ink-framed confirmation line appears after submit.

### Navigation
- **Header:** on the wall; brand name in Barlow Condensed 800 uppercase with the place name in Wall Grey. Links in Barlow Condensed uppercase at 1.2rem (declared 600, which renders with the self-hosted 700 face), Wall Grey, Wall Text on hover; the current page gets Wall Text and a 3px Calendar Red underline. "Spenden" carries a small red square before it.
- **Mobile (under 1060px):** an outlined "Menü" button (2px Wall Grey border, red when open) opens a full-width wall panel with stacked links on Wall Shadow hairlines; the current page is marked with the red square.
- **Index list:** the congregation index on the homepage: large Barlow Condensed titles, a description column, and a red inline SVG arrow that slides 0.35rem right on hover (0.2s).

### Footer
On the wall with a 6px Calendar Red top border, like the red binding strip of a calendar. Brand name, postal address, four columns of uppercase-titled link lists in Wall Grey, and a base line over a Wall Shadow hairline naming the IGMG as the source of the prayer times.

### Motion
- **The day line:** the now-dot and the ink progress move with the clock (updated every second, no animation). There is no entrance animation.
- **Reduced motion:** all transitions and animations are off, smooth scrolling is off.
- **Everything else:** the countdown ticks every second as text, not animation; the index arrow nudge is the only hover transition.

## Do's and Don'ts

### Do:
- **Do** build every new surface as a sheet of the same calendar or the back of one: paper ground, ink text, rules for structure.
- **Do** set numbers (dates, times, years, counts) in Barlow Condensed with tabular figures, larger than the words beside them.
- **Do** use Calendar Red for today, the next prayer, Sundays and dates; use Print Blue for the congregation's own board, notices and Fridays.
- **Do** open sections with a 4px ink rule head and separate rows with 1px ink hairlines.
- **Do** keep every corner square (0px).
- **Do** wrap every unconfirmed fact in `<mark class="todo">` so it shows yellow until the board confirms it.
- **Do** reserve real photo slots with tape and a "Foto folgt" label for the congregation's own pictures.
- **Do** keep the page still on arrival: no entrance animations; the day line's clock-driven dot is the only movement.
- **Do** pair German with Turkish on calendar labels, and set Arabic in its own face with `dir="rtl"`.

### Don't:
- **Don't** use cards: no filled, shadowed or rounded boxes on paper; group with rules or a full 2px note frame instead.
- **Don't** use pills or rounded chips for tags, buttons or filters.
- **Don't** use gradients as surfaces, backgrounds or text fills; the perforation dot row is the only gradient in the system.
- **Don't** put kickers or eyebrow labels above headings; a category word belongs in the date column of a dated list.
- **Don't** use green, gold, arabesque or geometric Islamic patterns, or a dome photo under a centred headline.
- **Don't** warm the paper toward cream (#f3f1ec was rejected); Newsprint stays #f1f1ee.
- **Don't** set Calendar Red as text on the wall.
- **Don't** add hero buttons; the first viewport navigates through the menu and in-text links only.
- **Don't** fill photo slots with stock photos of other mosques.
- **Don't** load fonts from a third party; Barlow and Barlow Condensed are self-hosted.
