// Repeated entry (career, education): date column, then heading, role and details.
export default /*css*/ `
[sections] section > article {
  display: grid;
  grid-template-columns: var(--date-column) minmax(0, 1fr);
  column-gap: var(--space-4);
  row-gap: var(--space-2);
  padding-top: var(--space-4);
  border-top: var(--rule-width) solid var(--rule);

  /* The section rule already sits above the first entry, which lines up with the section heading. */
  &:first-of-type {
    padding-top: 0;
    border-top: 0;
  }

  & > * {
    grid-column: 2;
  }

  & > p:has(> time:only-child) {
    grid-column: 1;
    grid-row: 1;
    line-height: 1.9;
  }

  & h3 {
    font-size: var(--type-entry);
    line-height: var(--line-heading);
  }

  & strong {
    font-weight: var(--weight-regular);
    color: var(--muted);
  }

  & ul {
    margin-top: var(--space-2);
  }

  @media screen and (width < 760px) {
    grid-template-columns: minmax(0, 1fr);

    & > *,
    & > p:has(> time:only-child) {
      grid-column: 1;
      grid-row: auto;
    }
  }
}
`;
