# CV site: design references

Reference research for the redesign (stage 3, step 2). The redesign builds on two of our own projects: Kiki v1 and Infradroid. The other sites below were reviewed as background; their screenshots (desktop 1440x900 and iPhone 15) are local only in `TMP/design-references/`.

## Primary references

### Kiki v1

Sources: `kiki_v1/public/uilib/tokens.css`, `kiki_v1/design/step-3/rounded-grid-v3.png`.

- Cool gray canvas (`#f5f6f7`) with white surfaces; charcoal (`#212529`) for text and solid controls. Dark theme: `#111315` canvas, `#1d2024` surfaces.
- Rounded blocks (1rem radius) that sit next to each other with a 2px gap, forming one rounded grid.
- Pill shapes for chips, search and primary actions; round icon buttons with an arrow for "open".
- Color comes from content (photos), not from the interface.
- Roboto Condensed, medium weight; compact type scale (small .8125rem, body 1rem, title 1.375rem, display up to 4.5rem).
- Light and dark themes via `data-theme`, following the system when no theme is set; ES, EN and RU labels.

### Infradroid landing

Sources: `infradroid/landing/src/styles/tokens.css`, `infradroid/landing/studies/previews/*-desktop-page.png`.

- Strict monochrome: paper `#f4f4f4` and ink `#111`, swapped with `light-dark()` for the dark theme. No accent color.
- IBM Plex Sans for reading, IBM Plex Mono for artwork. A very large, tight display title (up to 7rem, line-height .98).
- Artwork as monospace ASCII rendering of an object, beside the headline.
- Top bar: wordmark on the left; small text navigation and "Light / Dark" words on the right, the active one underlined.
- Left-aligned layout, 55ch reading measure, a small status label above the title, hairline rules between full-height sections, square solid button.

## What the CV takes from them

- From Infradroid: the editorial base. Monochrome paper/ink, a large typographic intro, a quiet text top bar where language and theme are words (EN ES RU, Light Dark), hairline section rules, a readable measure for long text.
- From Kiki: structure for repeated content. Career entries, open source projects and publications as rounded blocks joined by 2px gaps; pill chips for skills; round arrow buttons for links and the PDF download.
- Both: system-following light/dark with a remembered choice; layouts that survive ES and RU text lengths.

## Also reviewed: personal sites of design engineers

- [Brittany Chiang](https://brittanychiang.com/): two columns. Identity, section index and profile icons stay fixed on the left; About, Experience and Projects scroll on the right. Each job is a row: years on the left, role and company, short description, technology tags. The closest match to a long CV with many career entries.
- [Paco Coursey](https://paco.me/): text only, small type, a narrow centered column. Section labels in a muted tone, items as a three-column grid of link plus one-line description. Italic accent in the intro sentence.
- [Emil Kowalski](https://emilkowal.ski/): a single narrow column with generous vertical space. Label/value rhythm: "Today", "Projects", each item a title plus a muted line.
- [Lee Robinson](https://leerob.com/): serif text on white, a full-height illustration beside the bio, "Default / Long" switch for the bio length, dated list of posts with hairline separators.
- [Guillermo Rauch](https://rauchg.com/): the home page is a dense table of posts: year, title, view count. Reading the list is the whole design.
- [Anthony Fu](https://antfu.me/): a narrow column with inline project chips (icon plus name) inside prose, a top bar of icon links and a theme toggle.
- [Rauno Freiberg](https://rauno.me/): one large sentence in a big grotesk with a staggered indent, over a single bright geometric shape. The intro carries the personality.

## Also reviewed: studios

- [Pentagram](https://www.pentagram.com/): a plain text bar over full-bleed project imagery; small serif wordmark, large sans headline at the bottom.
- [Darkroom Engineering](https://darkroom.engineering/): monochrome red on black, condensed display type across the full width, monospace small print, technical UI chrome.
- [Basement Studio](https://basement.studio/): an interactive 3D scene as the hero, small type in the top bar.
- [Locomotive](https://locomotive.ca/en): an animated text intro (scrambled characters resolving into words) on black.
- [Josh Comeau](https://www.joshwcomeau.com/): playful illustration, a strong accent color, labelled content groups and category chips.

## Background notes

- Content is long and structured (8 career entries, 20 skills, lists), so layout must make scanning easy: Brittany Chiang's year column plus entry rows, or Rauch's dense dated table.
- Small text-first sites (Paco, Emil) prove that type, spacing and one accent are enough. They suit Publications and Social as simple lists.
- A memorable intro is where personality goes (Rauno, Darkroom, Locomotive); the rest of the page stays quiet.
- Fixed identity and navigation on desktop (Brittany Chiang) keep the shell available on a long page; on mobile it collapses into the page header.
- Theme toggle placement: in the top bar with the other controls (Anthony Fu, Josh Comeau). The language switch fits next to it.
- Patterns to avoid: dark navy with teal accents (very common in developer templates), gradients and glows, centered hero with a big avatar, card grids for everything.
