// Design tokens for the CV site (direction A: editorial, based on the Infradroid landing).
// The theme follows the system until an element with [data-theme] sets it explicitly.
export default /*css*/ `
:root {
  color-scheme: light dark;

  --paper: #f4f4f4;
  --ink: #111;
  --background: light-dark(var(--paper), var(--ink));
  --foreground: light-dark(var(--ink), var(--paper));
  --muted: color-mix(in srgb, var(--foreground) 58%, var(--background));
  --rule: color-mix(in srgb, var(--foreground) 22%, var(--background));

  --font-text: 'IBM Plex Sans', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
  --weight-regular: 400;
  --weight-medium: 500;

  --type-small: .8125rem;
  --type-body: 1.0625rem;
  --type-entry: 1.25rem;
  --type-section: clamp(1.5rem, 1rem + 1.6vw, 2.25rem);
  --type-display: clamp(3.25rem, 1.8rem + 5.6vw, 7rem);
  --line-reading: 1.5;
  --line-heading: 1.05;
  --line-display: .98;
  --tracking-heading: -.02em;
  --tracking-display: -.035em;

  --space-1: .25rem;
  --space-2: .5rem;
  --space-3: .75rem;
  --space-4: 1.25rem;
  --space-5: 2rem;
  --space-6: 4rem;
  --page-padding: clamp(1.25rem, 4vw, 2rem);
  /* Right content padding; fixed page controls can widen it to keep content clear of them. */
  --page-padding-end: var(--page-padding);
  --section-padding: clamp(2rem, 6vw, 4rem);
  --hero-padding: clamp(2rem, 8vw, 5rem);

  --rule-width: 1px;
  --radius-pill: 999px;
  --underline-offset: .3em;
  --button-padding: .75rem 1.25rem;

  --measure: 55ch;
  --layout-max: 100rem;
  --label-column: 12rem;
  --date-column: 9rem;
  --userpic-size: 2.75rem;
  --aside-height: 18rem;
  --control-size: 2.25rem;

  --transition: 160ms ease-out;
}

:root:has([data-theme='light']) {
  color-scheme: light;
}

:root:has([data-theme='dark']) {
  color-scheme: dark;
}
`;
