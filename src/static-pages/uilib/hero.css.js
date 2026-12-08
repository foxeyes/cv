// Intro block: label, display title, summary and actions. An [aside] right after the title fills the column to the right of everything below the label.
export default /*css*/ `
[hero] {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--space-5);
  padding: var(--hero-padding) var(--page-padding-end) var(--section-padding) var(--page-padding);
  border-bottom: var(--rule-width) solid var(--rule);

  & > * {
    grid-column: 1 / -1;
  }

  &:has(> h1 + [aside]) > :is(h1, h1 ~ :not([aside])) {
    grid-column: 1;
  }

  /* Row gaps stay 0, so the implicit rows of the long span collapse. */
  & > h1 + [aside] {
    grid-column: 2;
    grid-row: 2 / span 20;
    margin-top: var(--space-4);
  }

  & h1 {
    margin-top: var(--space-4);
    font-size: var(--type-display);
    line-height: var(--line-display);
    letter-spacing: var(--tracking-display);
  }

  & > p:first-child {
    font-size: var(--type-small);
  }

  & blockquote {
    max-width: var(--measure);
    margin-top: var(--space-5);
    padding: 0;
    border: 0;

    & p + p {
      margin-top: var(--space-3);
    }
  }

  & [actions] {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-5);
  }

  @media screen and (width < 760px) {
    &:has(> h1 + [aside]) > :is(h1, h1 ~ :not([aside])) {
      grid-column: 1 / -1;
    }

    & > h1 + [aside] {
      grid-column: 1 / -1;
      grid-row: auto;
      height: var(--aside-height);
    }
  }
}
`;
