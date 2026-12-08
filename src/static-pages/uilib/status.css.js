// Loading and error messages for async content, and the busy state of content being replaced.
export default /*css*/ `
[status] {
  padding: var(--section-padding) var(--page-padding-end) var(--section-padding) var(--page-padding);
  font-size: var(--type-small);
  color: var(--muted);

  &[role='alert'] {
    padding-block: var(--space-4);
    color: var(--foreground);
  }

  & a,
  & button {
    margin-left: var(--space-3);
  }

  & button {
    text-decoration-line: underline;
  }
}

/* Dims the main content inside a busy host (sym-import and its wrapper use display: contents). The delay keeps fast replacements from flashing. */
[busy] main {
  opacity: .5;
  transition: opacity var(--transition) 300ms;
}
`;
