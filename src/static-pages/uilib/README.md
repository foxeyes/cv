# uilib

CSS primitives for the CV site (editorial direction). Modules export CSS strings; `uilib.js` joins them with the font faces for a stylesheet entry. Texts never live here: they come from Markdown sections and the shell.

## Markup contract

Markdown is rendered by `sections/section.js`, which groups the flat HTML by headings:

- Content before the first `h2` becomes `<header hero>` when it contains an `h1`; otherwise it becomes a plain `<section>`.
- Each `h2` starts a `<section>` inside `<article sections>`. The `h2` sits in the label column.
- Each `h3` inside a section starts an entry (`<article>`): a paragraph holding only a `<time>` goes to the date column; `strong` text reads as the role.
- A blockquote that ends the last entry becomes a note for the whole section.
- Lists have no indent: muted mono `+` markers sit on the text edge and wrapped lines align with the item text; `ul[cols]` renders a ruled multi-column list without markers.

Markdown can carry these elements as inline HTML:

- `<p actions>` in the hero, holding `<a button>` links.
- An `[aside]` element right after the hero `h1` (such as a widget) fills the column to the right of the title, summary and actions; on narrow screens it follows the title at `--aside-height`. Print hides it.
- `<time>` for dates.
- `<dl facts>` with `<div>` groups of `<dt>` and `<dd>`: labeled values in two columns.
- `<ul contacts>`: profile links. On screen it is a regular list; in print its section becomes the contact line of the header.

## Shell primitives

- `[top-bar]`: sticky bar with the wordmark first, then `[switches]`. The wordmark (plain text or a link) can start with an `<img userpic>`: a small round grayscale photo.
- `[switches]` and `[switch]`: groups of text options. Options can be links or buttons.
- `[aria-current]` marks the active link in any navigation.
- `[theme-switch]`: a switch whose options have the values `light` and `dark`; it marks the scheme in use, including the system scheme before any choice.
- `[status]`: loading and error messages; add `role="alert"` for errors. A link or button inside offers a retry.
- `[busy]`: dims the `main` content of a host whose content is being replaced; the delay avoids a flash on fast loads.
- `[page-footer]`: footer line.

## Page padding

`--page-padding` is the side padding of the page. Content blocks (hero, sections, statuses) take their right padding from `--page-padding-end`, which equals it by default; a fixed control on the right edge can widen it while it shows.

## Theme

Tokens follow the system color scheme. Any element with `data-theme="light"` or `"dark"` fixes it for the page (`:root:has([data-theme])`), so an application can bind the theme on an element it owns.

## Print

Print media (also used for the PDFs) renders a formal CV from the same markup: black text in one font on white paper, a compact header (the uppercase name on one line, the hero label, then the `ul[contacts]` section as a single line), the summary, and sections with small uppercase labels on the left and dates in the regular font. Lists use `•` markers; `ul[cols]` prints in three columns without rules. The top bar, footer, statuses, actions and `[aside]` are hidden. To keep the name on one line, put a space before the `<br>` in the `h1`. The narrow-screen layouts apply to screens only. The PDF page footer (name and page numbers) comes from the PDF script.

## Fonts

IBM Plex WOFF2 subsets live in `../copy-fonts/` (published as `/fonts/`). Pass the fonts URL relative to the stylesheet to `uilib()`.
