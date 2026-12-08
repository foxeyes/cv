// Lists: "+" marked lists and ruled multi-column lists (ul[cols]).
export default /*css*/ `
/* Markers sit on the text edge; the item text hangs after them, so wrapped lines stay aligned. */
ul {
  padding: 0;
  list-style: none;

  & ul {
    margin-top: var(--space-1);
  }

  &:not([cols]) > li {
    position: relative;
    padding-left: var(--space-4);

    &::before {
      content: '+';
      position: absolute;
      left: 0;
      color: var(--muted);
      font-family: var(--font-mono);
    }
  }
}

li + li {
  margin-top: var(--space-1);
}

/* Every column starts with an item whose top rule is clipped away, so no column opens with a line. */
ul[cols] {
  columns: 2 14rem;
  column-gap: var(--space-5);
  margin-top: calc(-1 * var(--rule-width));
  clip-path: inset(var(--rule-width) 0 0 0);

  & li {
    margin: 0;
    padding: var(--space-1) 0;
    border-top: var(--rule-width) solid var(--rule);
    break-inside: avoid;
  }
}
`;
