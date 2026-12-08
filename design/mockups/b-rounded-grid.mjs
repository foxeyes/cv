import { cv, nav, languages, photoUrl } from './content.mjs';

export const title = 'B. Rounded grid';

const arrow = /*html*/ `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const moon = /*html*/ `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;

export const styles = /*css*/ `
:root {
  --canvas: #f5f6f7;
  --surface: #fff;
  --ink: #212529;
  --muted: #595f65;
  --line: #d9dcde;
  --radius: 1rem;
  --gap: 2px;
  --pad: clamp(.75rem, 3vw, 1.5rem);
}

:root[data-theme='dark'] {
  --canvas: #111315;
  --surface: #1d2024;
  --ink: #eceef0;
  --muted: #a3a9af;
  --line: #33383d;
}

* {
  box-sizing: border-box;
  margin: 0;
}

body {
  background: var(--canvas);
  color: var(--ink);
  font: 400 1rem/1.45 'Roboto Condensed', sans-serif;
  padding: var(--pad);
}

a {
  color: inherit;
  text-decoration: none;
}

.page {
  max-width: 72rem;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--gap);
}

.block {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 1.25rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  height: 2.5rem;
  padding: 0 1rem;
  border-radius: 999px;
  background: var(--canvas);
  font-weight: 500;
  white-space: nowrap;

  &[current] {
    background: var(--ink);
    color: var(--surface);
  }
}

.round {
  display: inline-grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  background: var(--ink);
  color: var(--surface);
  flex: none;

  &.light {
    background: var(--canvas);
    color: var(--ink);
  }
}

.top {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: .5rem;
  flex-wrap: wrap;

  & .identity {
    display: flex;
    align-items: center;
    gap: .75rem;
    margin-right: auto;

    & img {
      width: 2.75rem;
      height: 2.75rem;
      border-radius: 50%;
    }

    & strong {
      display: block;
      font-size: 1.125rem;
      font-weight: 500;
    }

    & span {
      color: var(--muted);
      font-size: .875rem;
    }
  }

  & nav, & .langs {
    display: flex;
    gap: .25rem;
  }
}

.intro {
  grid-column: span 8;
  padding: 2rem;

  & h1 {
    font-size: clamp(2.6rem, 6vw, 4.5rem);
    line-height: 1;
    font-weight: 500;
    letter-spacing: -.02em;
  }

  & p {
    margin-top: 1.25rem;
    font-size: 1.125rem;
    max-width: 52ch;
    color: var(--muted);
  }
}

.side {
  grid-column: span 4;
  display: grid;
  gap: var(--gap);

  & .block {
    display: flex;
    flex-direction: column;
    gap: .35rem;
  }

  & h2 {
    font-size: .8125rem;
    color: var(--muted);
    font-weight: 400;
  }

  & .pdf {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    background: var(--ink);
    color: var(--surface);

    & strong {
      font-size: 1.25rem;
      font-weight: 500;
    }

    & .round {
      background: var(--surface);
      color: var(--ink);
    }
  }
}

.skills {
  grid-column: 1 / -1;

  & h2 {
    font-size: 1.375rem;
    font-weight: 500;
    margin-bottom: 1rem;
  }

  & div {
    display: flex;
    flex-wrap: wrap;
    gap: .375rem;
  }
}

.heading {
  grid-column: 1 / -1;
  padding: 1.75rem .5rem .75rem;
  font-size: 1.375rem;
  font-weight: 500;
}

.job {
  grid-column: span 6;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: .5rem 1rem;

  & .pill {
    height: 2rem;
    font-size: .875rem;
    justify-self: start;
    grid-column: 1 / -1;
  }

  & h3 {
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 1.1;
  }

  & .role {
    color: var(--muted);
  }

  & ul {
    grid-column: 1 / -1;
    padding-left: 1.1rem;
    color: var(--muted);
  }
}

@media (width < 760px) {
  .top nav {
    order: 3;
    width: 100%;
  }

  .intro, .side, .job {
    grid-column: 1 / -1;
  }

  .intro {
    padding: 1.5rem;
  }
}
`;

/**
 * @param {String} theme
 */
export function body(theme) {
  return /*html*/ `
  <div class="page">
    <header class="top block">
      <a class="identity" href="#">
        <img src="${photoUrl}" alt="">
        <div><strong>${cv.name}</strong><span>${cv.role}</span></div>
      </a>
      <nav>${nav.map((item, index) => `<a class="pill" href="#" ${index === 0 ? 'current' : ''}>${item}</a>`).join('')}</nav>
      <div class="langs">${languages.map((item, index) => `<a class="pill" href="#" ${index === 0 ? 'current' : ''}>${item}</a>`).join('')}</div>
      <a class="round light" href="#" aria-label="${theme === 'dark' ? 'Light' : 'Dark'} theme">${moon}</a>
    </header>
    <div class="intro block">
      <h1>${cv.name}</h1>
      <p>${cv.summary}</p>
    </div>
    <div class="side">
      <a class="block pdf" href="#"><div><h2>Download</h2><strong>CV in PDF</strong></div><span class="round">${arrow}</span></a>
      <div class="block"><h2>Location</h2><p>${cv.location}</p><p>${cv.remote}</p></div>
      <div class="block"><h2>Languages</h2><p>${cv.languages.join('<br>')}</p></div>
    </div>
    <div class="skills block">
      <h2>Skills &amp; Experience</h2>
      <div>${cv.skills.map(item => `<span class="pill">${item}</span>`).join('')}</div>
    </div>
    <h2 class="heading">Career Highlights</h2>
    ${cv.career.map(job => /*html*/ `
    <article class="job block">
      <span class="pill">${job.years}</span>
      <div><h3>${job.company}</h3><p class="role">${job.role}</p></div>
      <a class="round" href="#" aria-label="${job.company}">${arrow}</a>
      <ul>${job.points.map(point => `<li>${point}</li>`).join('')}</ul>
    </article>`).join('')}
  </div>`;
}
