// Page top bar: wordmark (optionally with a userpic) and switch groups. It stays at the top while the page scrolls.
export default /*css*/ `
[top-bar] {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  padding: var(--space-4) var(--page-padding);
  border-bottom: var(--rule-width) solid var(--rule);
  background: var(--background);
  font-size: var(--type-small);

  & > :first-child {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    font-size: var(--type-body);
    font-weight: var(--weight-medium);
    text-decoration: none;
  }

  & a:not([aria-current]) {
    text-decoration: none;
  }
}

[userpic] {
  display: block;
  width: var(--userpic-size);
  height: var(--userpic-size);
  border-radius: 50%;
  object-fit: cover;
  filter: grayscale(1);
}

[switches] {
  display: flex;
  gap: var(--space-5);
}

[switch] {
  display: flex;
  gap: var(--space-2);
  color: var(--muted);

  & [aria-current] {
    color: var(--foreground);
  }
}

/* Options valued light and dark mark the scheme in use, including the system one before any choice. */
[theme-switch] {
  & [value='light'],
  & [value='dark'] {
    text-decoration-line: underline;
  }

  & [value='light'] {
    color: light-dark(var(--foreground), var(--muted));
    text-decoration-color: light-dark(currentColor, transparent);
  }

  & [value='dark'] {
    color: light-dark(var(--muted), var(--foreground));
    text-decoration-color: light-dark(transparent, currentColor);
  }
}
`;
