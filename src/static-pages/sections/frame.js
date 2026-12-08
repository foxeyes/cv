import { locales, languages, routeName } from '../locales.js';
import { icon } from '../../icons/icon.js';

export let photoUrl = 'https://rnd-pro.com/idn/8376fadc-c650-4b74-ea9e-e4e35d545c00/320';

/**
 * @param {String} route
 * @param {String} content
 * @param {String} [attributes]
 * @returns {String}
 */
function routeLink(route, content, attributes = '') {
  return /*html*/ `<a href="?${route}"${attributes} bind="onclick: [navigate]ROUTER">${content}</a>`;
}

/**
 * @param {import('../locales.js').Lang} lang
 * @returns {String}
 */
function topBar(lang) {
  let text = locales[lang];
  let languageLinks = languages.map((linkLang) => {
    let current = linkLang === lang ? ' aria-current="page"' : '';
    return routeLink(routeName(linkLang), linkLang.toUpperCase(), ` lang="${linkLang}" hreflang="${linkLang}"${current}`);
  }).join('');
  return /*html*/ `
    <header top-bar>
      <span><img userpic src="${photoUrl}" alt="">${text.name}</span>
      <div switches>
        <nav switch aria-label="${text.languageLabel}">${languageLinks}</nav>
        <form switch theme-switch aria-label="${text.themeLabel}" bind="onsubmit: [persist]PREFS">
          <button value="light" bind="onclick: [set]PREFS/theme">${text.light}</button>
          <button value="dark" bind="onclick: [set]PREFS/theme">${text.dark}</button>
        </form>
      </div>
    </header>`;
}

/**
 * @param {import('../locales.js').Lang} lang
 * @returns {String}
 */
function pageFooter(lang) {
  let text = locales[lang];
  return /*html*/ `
    <footer page-footer>
      <span>&copy; ${new Date().getFullYear()} ${text.name}</span>
      <span>${text.builtWith} <a href="https://rnd-pro.com/jsda/">JSDA-Kit</a></span>
    </footer>`;
}

/**
 * @param {import('../locales.js').Lang} lang
 * @returns {String}
 */
function scrollNav(lang) {
  let text = locales[lang];
  return /*html*/ `
    <scroll-nav role="group" aria-label="${text.scrollLabel}">
      <button type="button" value="top" aria-label="${text.scrollTop}" title="${text.scrollTop}">${icon('expand_less')}</button>
      <button type="button" value="center" aria-label="${text.scrollCenter}" title="${text.scrollCenter}">${icon('remove')}</button>
      <button type="button" value="bottom" aria-label="${text.scrollBottom}" title="${text.scrollBottom}">${icon('expand_more')}</button>
    </scroll-nav>`;
}

/**
 * Wraps screen content with the localized top bar, footer and scroll buttons of a fragment.
 * @param {import('../locales.js').Lang} lang
 * @param {String} content
 * @returns {String}
 */
export function frame(lang, content) {
  return topBar(lang) + /*html*/ `<main>${content}</main>` + pageFooter(lang) + scrollNav(lang);
}
