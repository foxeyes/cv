// Content section: the h2 sits in the label column, the rest of the section in the content column.
export default /*css*/ `
[sections] > section {
  display: grid;
  grid-template-columns: minmax(var(--label-column), 1fr) minmax(0, 2.4fr);
  column-gap: var(--space-5);
  row-gap: var(--space-4);
  align-items: start;
  padding: var(--section-padding) var(--page-padding-end) var(--section-padding) var(--page-padding);
  border-bottom: var(--rule-width) solid var(--rule);

  & > * {
    grid-column: 2;
    max-width: calc(var(--measure) * 1.6);
  }

  & > h2 {
    grid-column: 1;
    grid-row: 1;
    font-size: var(--type-section);
    line-height: var(--line-heading);
    letter-spacing: var(--tracking-heading);
  }

  & > blockquote {
    margin: 0;
    padding: 0;
    border: 0;
    color: var(--muted);
  }

  @media screen and (width < 760px) {
    grid-template-columns: minmax(0, 1fr);

    & > *,
    & > h2 {
      grid-column: 1;
      grid-row: auto;
    }
  }
}
`;
