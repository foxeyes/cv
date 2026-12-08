# CV site: screens and states

Approved screen list for the redesign (stage 3, step 1). Content comes from the Markdown in `src/static-pages/sections/`; each screen is a route in the html-app shell.

## Global shell

Shown on every route.

- Identity: profile photo, name, current role (Lead Product Engineer).
- Language switch: EN, ES, RU. It switches all texts: shell (navigation, footer, loading and error messages, page titles) and every screen.
- Theme switch: light and dark.
- Footer: year, "Built with JSDA-Kit" link.

States:

- Routes loading: `sections/index.json` is being fetched; navigation is empty.
- Routes load error: the route map failed to load; show the error with a retry action.
- Section loading: a fragment is being fetched after navigation.
- Section load error: the fragment failed to load; show the error with a retry action.
- Deep link: the page opens directly on any route in any language.
- Back/forward: browser history switches routes without a full reload.
- Language change: the current screen stays open and switches to the selected language.
- Theme: the first visit follows the system light/dark preference; a chosen theme is remembered for the next visit.
- Desktop, tablet and mobile layouts, including the switches on narrow screens.
- Print: the browser print view of the CV.

## CV

Same structure in all three languages.

- PDF download: an action on the screen that downloads the CV PDF in the current language.
- Intro: name, role, summary (three paragraphs).
- About: location (city and time zone, remote collaboration note) and languages (three with levels), shown side by side.
- Skills & Experience: 20 short items, shown in columns.
- Career Highlights: 8 entries, newest first. Each has company (often a link), role, years, and either bullet points (some nested) or a short story paragraph.
- Closing note: "This is only part of my story...".
- Open Source: 5 projects, each with a link and a one-line description.
- Publications: 11 articles (title, link, source), newest first; titles stay in their original language.
- Social: 6 profiles (LinkedIn, GitHub, X.com, Threads, Dev.to, Telegram) and the public CV; it replaces the former Public Profiles section.
- Education: 1 entry.

States:

- Long page: navigation and identity stay reachable while scrolling.
- Russian and Spanish text lengths differ from English; layouts must not depend on exact lengths.

## Not found

Any unknown route.

- "404" message in the current language, with a link back to the CV.

## Constraints

- Content stays in Markdown. The design styles the rendered markup (headings, paragraphs, lists, blockquotes, links, `ul[cols]`). Small HTML additions inside Markdown are possible where a component is needed.
- No application JavaScript beyond html-app; behavior comes from html-app tags and bindings. Exception: the decorative `graph-scene` WebGL widget in the hero.
- The same CV Markdown also produces the PDFs, so print-friendly styles matter.
- Every screen needs ES and RU texts. Shell and not-found texts need a translation source.
