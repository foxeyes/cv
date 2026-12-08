import { cv, nav, languages, photoUrl } from './content.mjs';

export const title = 'A. Editorial';

export const styles = /*css*/ `
:root {
  --paper: #f4f4f4;
  --ink: #111;
  --bg: var(--paper);
  --fg: var(--ink);
  --muted: color-mix(in srgb, var(--fg) 58%, var(--bg));
  --rule: color-mix(in srgb, var(--fg) 22%, var(--bg));
  --pad: clamp(1.25rem, 4vw, 2rem);
}

:root[data-theme='dark'] {
  --bg: var(--ink);
  --fg: var(--paper);
}

* {
  box-sizing: border-box;
  margin: 0;
}

body {
  background: var(--bg);
  color: var(--fg);
  font: 400 1.0625rem/1.5 'IBM Plex Sans', sans-serif;
}

a {
  color: inherit;
}

.bar {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding: 1.25rem var(--pad);
  font-size: .8125rem;

  & .name {
    font-weight: 500;
    font-size: 1rem;
  }

  & nav {
    display: flex;
    gap: 1.25rem;
    flex-wrap: wrap;
  }

  & .controls {
    display: flex;
    gap: 1.5rem;

    & span {
      display: flex;
      gap: .5rem;
      color: var(--muted);
    }
  }

  & [current] {
    color: var(--fg);
    text-decoration: underline;
    text-underline-offset: .3em;
  }

  & a {
    text-decoration: none;
  }
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 2rem;
  padding: clamp(2rem, 8vw, 5rem) var(--pad) clamp(2rem, 6vw, 4rem);
  border-bottom: 1px solid var(--rule);

  & .label {
    font-size: .8125rem;
    margin-bottom: 1.5rem;
  }

  & h1 {
    font-weight: 500;
    font-size: clamp(3.25rem, 1.8rem + 5.6vw, 7rem);
    line-height: .98;
    letter-spacing: -.035em;
  }

  & p {
    max-width: 55ch;
    margin-top: 2rem;
  }

  & .download {
    display: inline-block;
    margin-top: 2rem;
    padding: .75rem 1.25rem;
    background: var(--fg);
    color: var(--bg);
    font-size: .875rem;
    text-decoration: none;
  }

  & .userpic {
    width: clamp(7rem, 4rem + 12vw, 18rem);
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
    align-self: center;
  }
}

section {
  display: grid;
  grid-template-columns: minmax(12rem, 1fr) minmax(0, 2.4fr);
  gap: 2rem;
  padding: clamp(2rem, 6vw, 4rem) var(--pad);
  border-bottom: 1px solid var(--rule);

  & h2 {
    font-weight: 500;
    font-size: clamp(1.5rem, 1rem + 1.6vw, 2.25rem);
    line-height: 1.05;
    letter-spacing: -.02em;
  }
}

.facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem 2rem;

  & dt {
    font-size: .8125rem;
    color: var(--muted);
    margin-bottom: .25rem;
  }

  & dd {
    margin: 0;
  }
}

.skills {
  columns: 2 14rem;
  column-gap: 2rem;
  padding: 0;
  list-style: none;

  & li {
    padding: .35rem 0;
    border-top: 1px solid var(--rule);
    break-inside: avoid;
  }
}

.career {
  & article {
    display: grid;
    grid-template-columns: 9rem minmax(0, 1fr);
    gap: 1.5rem;
    padding: 1.25rem 0;
    border-top: 1px solid var(--rule);
  }

  & time {
    font: 400 .8125rem/1.9 'IBM Plex Mono', monospace;
    color: var(--muted);
  }

  & h3 {
    font-weight: 500;
    font-size: 1.25rem;
  }

  & .role {
    color: var(--muted);
  }

  & ul {
    margin-top: .75rem;
    padding-left: 1.1rem;
  }
}

@media (width < 760px) {
  .bar {
    flex-wrap: wrap;

    & nav {
      order: 3;
      width: 100%;
    }
  }

  .hero {
    grid-template-columns: 1fr;

    & .userpic {
      order: -1;
    }
  }

  section {
    grid-template-columns: 1fr;
  }

  .facts {
    grid-template-columns: 1fr;
  }

  .career article {
    grid-template-columns: 1fr;
    gap: .25rem;
  }
}
`;

/**
 * @param {String} theme
 */
export function body(theme) {
  return /*html*/ `
  <header class="bar">
    <a class="name" href="#">${cv.name}</a>
    <nav>${nav.map((item, index) => `<a href="#" ${index === 0 ? 'current' : ''}>${item}</a>`).join('')}</nav>
    <div class="controls">
      <span>${languages.map((item, index) => `<a href="#" ${index === 0 ? 'current' : ''}>${item}</a>`).join('')}</span>
      <span><a href="#" ${theme === 'light' ? 'current' : ''}>Light</a><a href="#" ${theme === 'dark' ? 'current' : ''}>Dark</a></span>
    </div>
  </header>
  <div class="hero">
    <div>
      <p class="label">${cv.role} / Buenos Aires</p>
      <h1>Alex<br>Matiasevich</h1>
      <p>${cv.summary}</p>
      <a class="download" href="#">Download CV (PDF)</a>
    </div>
    <img class="userpic" src="${photoUrl}" alt="">
  </div>
  <section>
    <h2>About</h2>
    <dl class="facts">
      <div><dt>Location</dt><dd>${cv.location}<br>${cv.remote}</dd></div>
      <div><dt>Languages</dt><dd>${cv.languages.join('<br>')}</dd></div>
    </dl>
  </section>
  <section>
    <h2>Skills &amp; Experience</h2>
    <ul class="skills">${cv.skills.map(item => `<li>${item}</li>`).join('')}</ul>
  </section>
  <section class="career">
    <h2>Career Highlights</h2>
    <div>
      ${cv.career.map(job => /*html*/ `
      <article>
        <time>${job.years}</time>
        <div>
          <h3><a href="#">${job.company}</a></h3>
          <p class="role">${job.role}</p>
          <ul>${job.points.map(point => `<li>${point}</li>`).join('')}</ul>
        </div>
      </article>`).join('')}
    </div>
  </section>`;
}
