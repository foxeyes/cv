import { md } from 'jsda-kit/node/md.js';
import { locales, languages, routeName } from '../locales.js';
import { frame } from './frame.js';

let sectionsDir = './src/static-pages/sections';
let h2Start = /(?=<h2[\s>])/;
let h3Start = /(?=<h3[\s>])/;
let trailingQuote = /<blockquote>(?:(?!<blockquote>)[\s\S])*<\/blockquote>\s*$/;

/**
 * A blockquote that closes the last entry is a note for the whole section, so it stays outside the entries.
 * @param {String} html
 * @returns {String}
 */
function wrapEntries(html) {
  let [head, ...entries] = html.split(h3Start);
  if (!entries.length) {
    return head;
  }
  let last = entries.pop() ?? '';
  let note = last.match(trailingQuote)?.[0] ?? '';
  entries.push(last.slice(0, last.length - note.length));
  return head + entries.map((entry) => `<article>${entry}</article>`).join('') + note;
}

/**
 * Groups flat Markdown HTML: the intro becomes the hero, each h2 a section, each h3 an entry.
 * @param {String} html
 * @returns {String}
 */
export function structure(html) {
  let [intro, ...sections] = html.split(h2Start);
  let introHtml = '';
  if (intro.includes('<h1')) {
    introHtml = `<header hero>${intro}</header>`;
  } else if (intro.trim()) {
    introHtml = `<section>${intro}</section>`;
  }
  return introHtml + sections.map((section) => `<section>${wrapEntries(section)}</section>`).join('');
}

/**
 * @param {import('../locales.js').Lang} lang
 * @returns {Promise<String>}
 */
export async function cvContent(lang) {
  let html = await md(`${sectionsDir}/cv/${lang}/index.md`);
  return `<article sections>${structure(html)}</article>`;
}

/**
 * @param {import('../locales.js').Lang} lang
 * @returns {Promise<String>}
 */
export async function fragment(lang) {
  return frame(lang, await cvContent(lang));
}

/**
 * The error route has no language of its own: the shell keeps the previous screen's language in PAGE/lang.
 * @returns {String}
 */
export function notFoundFragment() {
  return languages.map((lang) => {
    let text = locales[lang];
    let content = /*html*/ `
      <article sections>
        <header hero>
          <p>404</p>
          <h1>${text.notFound}</h1>
          <p actions><a button href="?${routeName(lang)}" bind="onclick: [navigate]ROUTER">${text.notFoundAction}</a></p>
        </header>
      </article>`;
    return /*html*/ `<sym-conditional when="PAGE/lang" is="${lang}" behavior="dom-add">${frame(lang, content)}</sym-conditional>`;
  }).join('');
}
