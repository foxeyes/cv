// A vertical pill fixed at the right edge, filled with the text color; its buttons use the page background color.
export default /*css*/ `
scroll-nav {
  position: fixed;
  top: 50%;
  right: var(--space-4);
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-1);
  border-radius: var(--radius-pill);
  background: currentColor;
  translate: 0 -50%;

  & button {
    display: grid;
    place-items: center;
    width: var(--control-size);
    height: var(--control-size);
    border-radius: var(--radius-pill);
    color: var(--background);
    transition: background-color var(--transition);

    /* The shared icon box is 1.5em, wider than the button; at the glyph size it can be centered. */
    & [icon] {
      width: 1em;
      height: 1em;
      line-height: 1;
    }

    &:hover {
      background: color-mix(in srgb, var(--background) 18%, transparent);
    }

    &:focus-visible {
      outline-color: var(--background);
      outline-offset: calc(-2 * var(--rule-width));
    }
  }

  @media screen and (width < 760px) {
    display: none;
  }

  @media print {
    display: none;
  }
}
`;
