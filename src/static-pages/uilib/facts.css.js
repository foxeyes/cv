// Facts: labeled values in two columns (one on narrow screens).
export default /*css*/ `
dl[facts] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4) var(--space-5);
  margin: 0;

  & dt {
    margin-bottom: var(--space-1);
    font-size: var(--type-small);
    color: var(--muted);
  }

  & dd {
    margin: 0;
  }

  @media screen and (width < 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
}
`;
