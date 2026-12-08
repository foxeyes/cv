// Solid square action, used for links that start an action such as a download.
export default /*css*/ `
[button] {
  display: inline-block;
  padding: var(--button-padding);
  border: var(--rule-width) solid var(--foreground);
  background: var(--foreground);
  color: var(--background);
  font-size: var(--type-small);
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--transition), color var(--transition);

  &:hover {
    background: var(--background);
    color: var(--foreground);
  }
}
`;
