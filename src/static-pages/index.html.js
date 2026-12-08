import fs from 'fs';
import CFG, { getSitemapConfig } from 'jsda-kit/cfg';
import ICONS_LINK from '../icons/link.html.js';
import { pageDefaults } from './page-defaults.js';
import { locales, defaultLang, shellTexts } from './locales.js';
import { ogSize } from '../og-image/og-template.js';

let symbioteVersion = JSON.parse(fs.readFileSync('./node_modules/@symbiotejs/symbiote/package.json', 'utf8')).version;
let htmlAppUrl = CFG.importmap.srcSchema.replaceAll('{pkg-name}', `@symbiotejs/symbiote@${symbioteVersion}/html-app`);
let text = locales[defaultLang];
let siteUrl = getSitemapConfig(CFG).baseUrl;

// PAGE mirrors the active route's language and status texts; the import publishes its own status into it.
let pageState = {
  ...shellTexts(defaultLang),
  importing: false,
  importError: '',
};

let preferences = {
  theme: 'system',
};

// The route map is not loaded yet when its own status shows, so those texts use the default language.
export default /*html*/ `<!DOCTYPE html>
<html lang="${defaultLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${pageDefaults.DESCRIPTION}">
  <meta name="author" content="${pageDefaults.AUTHOR}">
  <meta name="keywords" content="${pageDefaults.KEYWORDS}">
  <title>${pageDefaults.AUTHOR}</title>
  <meta property="og:type" content="website">
  <meta property="og:url" content="${siteUrl}">
  <meta property="og:title" content="${pageDefaults.AUTHOR}">
  <meta property="og:description" content="${pageDefaults.DESCRIPTION}">
  <meta property="og:image" content="${new URL('images/og.png', siteUrl)}">
  <meta property="og:image:width" content="${ogSize.width}">
  <meta property="og:image:height" content="${ogSize.height}">
  <meta property="og:image:alt" content="${pageDefaults.AUTHOR}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="./images/favicon.png">
  <link rel="preload" href="./fonts/IBMPlexSans-Regular-Latin1.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="./css/index.css">
  ${ICONS_LINK}
  <script type="module" src="${htmlAppUrl}"></script>
  <script type="module" src="./js/index.js"></script>
</head>
<body>
  <sym-context ctx="PREFS" storage-key="cv-preferences" storage-keys="theme">
    <script type="application/json">${JSON.stringify(preferences)}</script>
    <sym-router ctx="ROUTER" src="./sections/index.json" bind="@data-theme: PREFS/theme">
      <p status bind="hidden: !loading">${text.loadingText}</p>
      <p status role="alert" bind="hidden: !loadError">
        ${text.errorText}
        <button type="button" bind="onclick: [load]ROUTER">${text.retryText}</button>
      </p>
      <sym-context ctx="PAGE" bind="$: ROUTER/params">
        <script type="application/json">${JSON.stringify(pageState)}</script>
        <p status role="alert" bind="hidden: !importError">
          <span bind="textContent: errorText"></span>
          <a href="" bind="textContent: retryText"></a>
        </p>
        <sym-import
          bind="src: ROUTER/src; @lang: lang; @busy: importing"
          pub-map="PAGE/importing: loading; PAGE/importError: loadErrorMessage">
          <p status bind="hidden: !loading; textContent: PAGE/loadingText"></p>
        </sym-import>
      </sym-context>
    </sym-router>
  </sym-context>
</body>
</html>`;
