# CV site rebuild with Symbiote HTML-app

Goal: one HTML-app shell (`index.html`) with `sym-router` and `sym-import`; every page becomes an HTML fragment generated from the existing Markdown by JSDA.

## Decisions

- Pages are routes. One `sym-import` shows the fragment of the active route.
- Fragments are built from the existing Markdown with JSDA entries in `src/static-pages/sections/`.
- Each CV language is its own route: `?cv`, `?cv-es`, `?cv-ru`.
- The shell replaces the current `index.html`.
- Query routes (`?name`) work on any static server without rewrites.
- The shell loads the html-app module from the CDN schema in `project.cfg.js`, pinned to the installed Symbiote version. The bundled `js/index.js` keeps `@symbiotejs/symbiote` external, and the import map has no `html-app` subpath, so the shell does not use them.

## Structure

```
src/static-pages/
  index.html.js           shell: preferences, router, page state, sym-import
  locales.js              shell and screen texts, languages, route names
  uilib/                  CSS primitives
  sections/
    section.js            Markdown structuring and fragment builders
    frame.js              localized top bar and footer of a fragment
    index.json.js         route map -> sections/index.json
    cv/en/index.md        CV content per language
    cv/en/index.html.js   one folder per route fragment -> sections/cv/en/index.html
```

- Fragments live in folders and are requested with a trailing slash. Static servers such as `serve` and Cloudflare Pages redirect `*.html` URLs, and `sym-import` does not follow redirects. The folders also match the default JSDA entry patterns.
- `sym-import` resolves relative `href`s against the fragment URL, so fragment links to site files use `../../`.

## Stages

1. [x] Shell, section fragments and route map; replace `index.html`.
2. [x] Remove the old page entries (`cv-es/`, `cv-ru/`, `publications/`, `social/`, `downloads/`, `gallery/`, `projects/`) and move their Markdown into `sections/`; update the PDF script and `llms.txt` paths.
   - `getPage()`, `page.tpl.html` and the static `js/index.js` side-panel bundle had no users left and are removed. Shared meta defaults live in `page-defaults.js`.
   - `downloads/copy-pdf/` stays: it publishes the PDFs to `downloads/pdf/`.
   - `/sections/` is excluded from the sitemap.
3. [x] Redesign (design pipeline: screens, references, design tokens, uilib, composition), in review.
   - [x] Screens and states list: `planning/cv-screens.md` (approved).
   - [x] Reference research: `planning/cv-design-references.md` (approved; Kiki v1 and Infradroid as primary references).
   - [x] Design direction: A (editorial) with the round color userpic instead of the ASCII portrait for now. HTML mockups A-C in `design/mockups/` (`node design/mockups/render.mjs` renders `renders/*.png`); Codex concept images D-E in `design/mockups/codex/`.
   - [x] Design tokens: `src/static-pages/uilib/tokens.css.js` (approved).
   - [x] UI primitives: `src/static-pages/uilib/` (contract in its README), IBM Plex Latin1 and Cyrillic subsets in `src/static-pages/copy-fonts/` (approved). Demo: `node design/uilib/render.mjs`.
   - [x] Composition (in review).
     - The site is one CV screen per language (`cv`, `cv-es`, `cv-ru`); Publications and Social are CV sections, and the top bar has no section navigation. `src/static-pages/locales.js` holds every shell and screen text, the language list and route naming.
     - Each fragment carries its localized top bar and footer (`sections/frame.js`), so the current language and theme labels are static HTML.
     - Route fields `lang`, `loadingText`, `errorText` and `retryText` reach the shell through `ROUTER/params` into the `PAGE` context. The not-found route has none of them, so it keeps the previous screen's language and shows the matching block of the not-found fragment.
     - Theme: `PREFS/theme` (stored in the browser with `[persist]PREFS`) is bound to `data-theme` on `sym-router`; tokens follow it through `:root:has([data-theme])`.
     - Status: the route map status uses the default language (no route is known yet); fragment loading, errors and the busy state use `PAGE`, published by `sym-import` through `pub-map`.
     - CV Markdown: role and location as the hero label, userpic, PDF action, `<time>` years. The closing note stays in the Markdown as the trailing blockquote and becomes a section note.
     - Print styles live in uilib (`print.css.js`); `npm run pdf` renders the same CV fragment with them. The Downloads, Publications and Social screens are removed.
     - Scroll buttons: the `scroll-nav` widget (`widgets/scroll-nav/`) is a fixed pill at the right edge with top, middle and bottom buttons; the frame supplies the localized labels. Hidden on narrow screens and in print.
     - Favicon: `npm run favicon` renders the grayscale round userpic at 64px to `copy-images/favicon.png` (published as `/images/favicon.png`).
     - OG image: `src/og-image/og-template.js` renders the dark hero with the graph widget at 1200x630; `npm run og` writes `copy-images/og.png` (published as `/images/og.png`). The shell's OG tags use the sitemap `baseUrl` as the site URL.
     - Hero widget: `graph-scene` (`src/static-pages/widgets/graph-scene/`), a dependency-free custom element drawing a seeded 3D graph with raw WebGL in the current text color. The shell loads it from `js/index.js` before fragments import it; the CV Markdown places it after the `h1` with the `[aside]` attribute. It leans toward the pointer and highlights nodes near it, lets nodes fade out and back in, pauses off screen and in hidden tabs, keeps one still frame for reduced motion and is hidden in print.
