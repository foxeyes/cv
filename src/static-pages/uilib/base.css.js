export default /*css*/ `
*,
*::before,
*::after {
  box-sizing: border-box;
}

/* The page still scrolls; Safari has no scrollbar-width. */
:root {
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-text);
  font-size: var(--type-body);
  font-weight: var(--weight-regular);
  line-height: var(--line-reading);
  -webkit-text-size-adjust: 100%;
  transition: background-color var(--transition), color var(--transition);
}

h1,
h2,
h3,
p,
ul,
ol,
blockquote,
figure {
  margin: 0;
}

h1,
h2,
h3 {
  font-weight: var(--weight-medium);
}

a {
  color: inherit;
  text-decoration-thickness: var(--rule-width);
  text-underline-offset: var(--underline-offset);
}

/* Buttons read as text; the solid action style is the [button] primitive. */
button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration-thickness: var(--rule-width);
  text-underline-offset: var(--underline-offset);
  cursor: pointer;
}

[aria-current] {
  text-decoration: underline;
}

:focus-visible {
  outline: var(--rule-width) solid var(--foreground);
  outline-offset: var(--space-1);
}

time {
  font-family: var(--font-mono);
  font-size: var(--type-small);
  color: var(--muted);
}

[hidden] {
  display: none !important;
}
`;
