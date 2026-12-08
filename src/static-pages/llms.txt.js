import fs from 'fs';
import CFG, { getSitemapConfig } from 'jsda-kit/cfg';
import { pageDefaults } from './page-defaults.js';
import { languages, defaultLang, routeName, pdfName } from './locales.js';

let siteUrl = getSitemapConfig(CFG).baseUrl;
let source = fs.readFileSync(`./src/static-pages/sections/cv/${defaultLang}/index.md`, 'utf8');

// The CV Markdown carries inline HTML for the site layout; plain Markdown reads better for language models.
let htmlToMarkdown = [
  [
    /<a href="([^"]+)">([^<]+)<\/a>/g,
    '[$2]($1)',
  ],
  [
    /^[ \t]*<dt>([^<]+)<\/dt>\s*<dd>([^<]*(?:<br>[^<]*)*)<\/dd>/gm,
    '- $1: $2',
  ],
  [
    /<br>/g,
    '; ',
  ],
  [
    /^[ \t]*<li>(.*)<\/li>$/gm,
    '- $1',
  ],
  [
    /<time>([^<]+)<\/time>/g,
    '$1',
  ],
  [
    /^[ \t]*<\/?(?:dl|ul|div)[^>]*>\n/gm,
    '',
  ],
];

let [hero, ...sections] = source.split(/^(?=## )/m);
let summary = hero.match(/^> .*$/m)?.[0].slice(2) ?? '';
let content = htmlToMarkdown.reduce((text, [pattern, replacement]) => {
  return text.replace(pattern, /** @type {String} */ (replacement));
}, sections.join(''));

let links = languages.map((lang) => {
  let page = new URL(`?${routeName(lang)}`, siteUrl);
  let pdf = new URL(`downloads/pdf/${pdfName(lang)}`, siteUrl);
  return `- ${lang.toUpperCase()}: [web page](${page}), [PDF](${pdf})`;
}).join('\n');

export default `# ${pageDefaults.AUTHOR}

> ${pageDefaults.DESCRIPTION}

${summary}

## CV versions

${links}

${content.trim()}
`;
