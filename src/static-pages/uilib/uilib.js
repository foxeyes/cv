import tokens from './tokens.css.js';
import { fontFaces } from './fonts.css.js';
import base from './base.css.js';
import topBar from './top-bar.css.js';
import hero from './hero.css.js';
import section from './section.css.js';
import entry from './entry.css.js';
import list from './list.css.js';
import facts from './facts.css.js';
import button from './button.css.js';
import status from './status.css.js';
import footer from './footer.css.js';
import print from './print.css.js';

/**
 * Full uilib stylesheet.
 * @param {String} fontsPath URL of the fonts folder, relative to the stylesheet
 * @returns {String}
 */
export function uilib(fontsPath) {
  return [
    fontFaces(fontsPath),
    tokens,
    base,
    topBar,
    hero,
    section,
    entry,
    list,
    facts,
    button,
    status,
    footer,
    print,
  ].join('\n');
}
