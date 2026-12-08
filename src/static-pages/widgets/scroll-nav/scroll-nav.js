let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/** @type {Record<String, () => Number>} */
let scrollTargets = {
  top: () => 0,
  center: () => (document.documentElement.scrollHeight - window.innerHeight) / 2,
  bottom: () => document.documentElement.scrollHeight - window.innerHeight,
};

/**
 * Page scroll buttons: the value of each child button names its target (top, center or bottom).
 * Scrolling is smooth unless the user prefers reduced motion. The element hides itself while the page does not scroll.
 */
export class ScrollNav extends HTMLElement {
  // The root element resizes with the page content; the window resizes with the viewport.
  #resizeObserver = new ResizeObserver(() => this.#updateVisibility());

  connectedCallback() {
    this.addEventListener('click', this.#onClick);
    this.#resizeObserver.observe(document.documentElement);
    window.addEventListener('resize', this.#updateVisibility);
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.#onClick);
    this.#resizeObserver.disconnect();
    window.removeEventListener('resize', this.#updateVisibility);
  }

  #updateVisibility = () => {
    this.hidden = scrollTargets.bottom() <= 0;
  };

  #onClick = (/** @type {MouseEvent} */ event) => {
    let button = /** @type {Element} */ (event.target).closest('button');
    let target = scrollTargets[button?.value];
    if (!target) {
      return;
    }
    window.scrollTo({
      top: target(),
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  };
}

customElements.define('scroll-nav', ScrollNav);
