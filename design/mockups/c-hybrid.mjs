import { cv, nav, languages, portrait } from './content.mjs';

export const title = 'C. Hybrid';

const arrow = /*html*/ `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const download = /*html*/ `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const styles = /*css*/ `
:root {
  --paper: #f4f4f4;
  --ink: #111;
  --bg: var(--paper);
  --fg: var(--ink);
  --block: color-mix(in srgb, var(--fg) 5%, var(--bg));
  --muted: color-mix(in srgb, var(--fg) 58%, var(--bg));
  --rule: color-mix(in srgb, var(--fg) 18%, var(--bg));
  --radius: 1rem;
  --gap: 2px;
  --pad: clamp(1rem, 3vw, 2rem);
}

:root[data-theme='dark'] {
  --bg: var(--ink);
  --fg: var(--paper);
  --block: color-mix(in srgb, var(--fg) 8%, var(--bg));
}

* {
  box-sizing: border-box;
  margin: 0;
}

body {
  background: var(--bg);
  color: var(--fg);
  font: 400 1rem/1.5 'IBM Plex Sans', sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

.layout {
  display: grid;
  grid-template-columns: 26rem minmax(0, 1fr);
  min-height: 100vh;
}

aside {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: var(--pad);
  border-right: 1px solid var(--rule);

  & .controls {
    display: flex;
    justify-content: space-between;
    font-size: .8125rem;
    color: var(--muted);

    & span {
      display: flex;
      gap: .6rem;
    }
  }

  & [current] {
    color: var(--fg);
    text-decoration: underline;
    text-underline-offset: .3em;
  }

  & pre {
    font: 400 .5rem/1.02 'IBM Plex Mono', monospace;
    margin-top: 1rem;
  }

  & h1 {
    font-weight: 500;
    font-size: 3.5rem;
    line-height: .98;
    letter-spacing: -.035em;
  }

  & .role {
    margin-top: .75rem;
    color: var(--muted);
  }

  & nav {
    display: flex;
    flex-direction: column;
    gap: .25rem;
    margin-top: auto;
    font-size: 1.5rem;
    font-weight: 500;
    letter-spacing: -.01em;

    & a:not([current]) {
      color: var(--muted);
    }

    & [current] {
      text-decoration: none;
    }

    & [current]::before {
      content: '';
      display: inline-block;
      width: .45em;
      height: .45em;
      margin-right: .4em;
      border-radius: 50%;
      background: var(--fg);
      vertical-align: .15em;
    }
  }
}

main {
  padding: var(--pad);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--gap);
  align-content: start;
}

.block {
  background: var(--block);
  border-radius: var(--radius);
  padding: 1.5rem;
}

.round {
  display: inline-grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid var(--fg);
  flex: none;

  &.solid {
    background: var(--fg);
    color: var(--bg);
  }
}

.summary {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1.5rem;
  align-items: end;
  padding: 2rem;

  & p {
    font-size: 1.375rem;
    line-height: 1.4;
    letter-spacing: -.01em;
    max-width: 44ch;
  }

  & .pdf {
    display: flex;
    align-items: center;
    gap: .75rem;
    font-size: .875rem;
    white-space: nowrap;
  }
}

.fact {
  & h2 {
    font: 400 .75rem/1.5 'IBM Plex Mono', monospace;
    text-transform: uppercase;
    letter-spacing: .06em;
    color: var(--muted);
    margin-bottom: .5rem;
  }
}

.skills {
  grid-column: 1 / -1;

  & div {
    display: flex;
    flex-wrap: wrap;
    gap: .375rem;
  }

  & span {
    padding: .3rem .8rem;
    border: 1px solid var(--rule);
    border-radius: 999px;
    font-size: .875rem;
  }
}

.label {
  grid-column: 1 / -1;
  padding: 2rem .25rem .75rem;
  font: 400 .75rem/1.5 'IBM Plex Mono', monospace;
  text-transform: uppercase;
  letter-spacing: .06em;
  color: var(--muted);
}

.job {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr) auto;
  gap: 1rem 1.5rem;

  & time {
    font: 400 .8125rem/2 'IBM Plex Mono', monospace;
    color: var(--muted);
  }

  & h3 {
    font-weight: 500;
    font-size: 1.375rem;
    line-height: 1.2;
  }

  & .role {
    color: var(--muted);
  }

  & ul {
    margin-top: .75rem;
    padding-left: 1.1rem;
  }
}

@media (width < 860px) {
  .layout {
    grid-template-columns: 1fr;
  }

  aside {
    position: static;
    height: auto;
    border-right: 0;

    & pre {
      font-size: .42rem;
    }

    & h1 {
      font-size: 2.75rem;
    }

    & nav {
      flex-direction: row;
      gap: 1rem;
      font-size: 1.125rem;
    }
  }

  main {
    grid-template-columns: 1fr;
    padding-top: 0;
  }

  .summary {
    grid-template-columns: 1fr;
    padding: 1.5rem;

    & p {
      font-size: 1.125rem;
    }
  }

  .job {
    grid-template-columns: minmax(0, 1fr) auto;

    & time {
      grid-column: 1 / -1;
    }
  }
}
`;

/**
 * @param {String} theme
 */
export function body(theme) {
  return /*html*/ `
  <div class="layout">
    <aside>
      <div class="controls">
        <span>${languages.map((item, index) => `<a href="#" ${index === 0 ? 'current' : ''}>${item}</a>`).join('')}</span>
        <span><a href="#" ${theme === 'light' ? 'current' : ''}>Light</a><a href="#" ${theme === 'dark' ? 'current' : ''}>Dark</a></span>
      </div>
      <pre aria-hidden="true">${portrait}</pre>
      <div>
        <h1>Alex<br>Matiasevich</h1>
        <p class="role">${cv.role}</p>
      </div>
      <nav>${nav.map((item, index) => `<a href="#" ${index === 0 ? 'current' : ''}>${item}</a>`).join('')}</nav>
    </aside>
    <main>
      <div class="summary block">
        <p>${cv.summary}</p>
        <a class="pdf" href="#"><span class="round solid">${download}</span>CV in PDF</a>
      </div>
      <div class="fact block"><h2>Location</h2><p>${cv.location}</p><p>${cv.remote}</p></div>
      <div class="fact block"><h2>Languages</h2><p>${cv.languages.join('<br>')}</p></div>
      <div class="skills fact block">
        <h2>Skills &amp; Experience</h2>
        <div>${cv.skills.map(item => `<span>${item}</span>`).join('')}</div>
      </div>
      <h2 class="label">Career Highlights</h2>
      ${cv.career.map(job => /*html*/ `
      <article class="job block">
        <time>${job.years}</time>
        <div>
          <h3>${job.company}</h3>
          <p class="role">${job.role}</p>
          <ul>${job.points.map(point => `<li>${point}</li>`).join('')}</ul>
        </div>
        <a class="round" href="#" aria-label="${job.company}">${arrow}</a>
      </article>`).join('')}
    </main>
  </div>`;
}
