// Print and PDF: a formal one-column CV through the same markup. The hero and the ul[contacts] section form a compact header;
// sections keep small uppercase labels on the left; text is plain black in one font.
export default /*css*/ `
@page {
  size: A4;
  margin: 14mm 14mm 16mm;
}

@media print {
  :root,
  :root:has([data-theme]) {
    color-scheme: light;
  }

  :root {
    font-size: 10.5px;
    font-variant-ligatures: none;
    print-color-adjust: exact;

    --paper: #fff;
    --muted: var(--ink);
    --rule: #b8b8b8;
    --font-mono: var(--font-text);
    --type-body: 1rem;
    --type-small: .875rem;
    --type-entry: 1.125rem;
    --type-section: .875rem;
    --type-display: 2.25rem;
    --line-heading: 1.3;
    --line-display: 1.1;
    --tracking-heading: .08em;
    --tracking-display: .06em;
    --page-padding: 0;
    --section-padding: var(--space-4);
    --label-column: 9rem;
    --date-column: 7rem;
    --transition: 0s;
  }

  [top-bar],
  [page-footer],
  [status],
  [actions],
  [aside] {
    display: none !important;
  }

  a {
    text-decoration: none;
  }

  /* Header order: name, role line, contacts, then the summary and the sections. */
  [sections] {
    display: flex;
    flex-direction: column;
  }

  [hero] {
    display: contents;

    & h1 {
      order: -3;
      margin: 0;
      text-transform: uppercase;

      & br {
        display: none;
      }
    }

    & > p:first-child {
      order: -2;
      margin-top: var(--space-1);
      font-size: var(--type-body);
    }

    & blockquote {
      max-width: none;
      margin: 0;
      padding: var(--space-4) 0;
      border-bottom: var(--rule-width) solid var(--rule);
    }
  }

  [sections] > section:has(> ul[contacts]) {
    order: -1;
    display: block;
    padding: var(--space-2) 0 var(--space-4);

    & > h2 {
      display: none;
    }
  }

  ul:not([cols]) > li::before {
    content: '•';
  }

  ul[contacts] > li {
    display: inline;
    margin: 0;
    padding: 0;

    &::before {
      content: none;
    }

    & + li::before {
      content: '·';
      position: static;
      margin: 0 var(--space-2) 0 var(--space-1);
    }
  }

  [sections] > section {
    grid-template-columns: var(--label-column) minmax(0, 1fr);
    column-gap: var(--space-4);
    row-gap: var(--space-3);

    & > * {
      max-width: none;
    }

    & > h2 {
      padding-top: .2em;
      text-transform: uppercase;
    }

    & > blockquote {
      font-style: italic;
    }
  }

  [sections] section > article {
    grid-template-columns: var(--date-column) minmax(0, 1fr);
    padding-top: var(--space-3);
    border-top: 0;
    row-gap: var(--space-1);

    &:first-of-type {
      padding-top: 0;
    }

    /* A wrapped date spans the heading, role and details rows instead of stretching the heading row. */
    & > p:has(> time:only-child) {
      grid-row: 1 / span 3;
      line-height: var(--line-heading);
      padding-top: .2em;
    }

    & strong {
      font-style: italic;
    }
  }

  ul[cols] {
    columns: 3;
    margin-top: 0;
    clip-path: none;

    & li {
      padding: 0 0 var(--space-1);
      border-top: 0;
    }
  }

  h2,
  h3 {
    break-after: avoid;
  }

  [sections] section > article,
  li,
  blockquote {
    break-inside: avoid;
  }
}
`;
