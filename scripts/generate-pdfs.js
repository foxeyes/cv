import fs from 'fs';
import path from 'path';
import { createPageRenderer, styles } from './page-renderer.js';
import { cvContent } from '../src/static-pages/sections/section.js';
import { locales, languages } from '../src/static-pages/locales.js';

let outDir = './src/static-pages/downloads/copy-pdf';

fs.mkdirSync(outDir, {
  recursive: true,
});

let renderer = await createPageRenderer();

/**
 * Chrome renders the footer in its own document inside the bottom page margin, without the page fonts.
 * @param {String} name
 * @returns {String}
 */
function pageFooter(name) {
  return /*html*/ `
    <style>
      footer {
        width: 100%;
        margin: 0 14mm;
        display: flex;
        justify-content: space-between;
        font-family: 'IBM Plex Sans', system-ui, sans-serif;
        font-size: 7.5pt;
        color: #555;
      }
    </style>
    <footer>
      <span>${name} · CV</span>
      <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
    </footer>`;
}

for (let lang of languages) {
  let file = `Alex_Matiasevich_CV_${lang.toUpperCase()}.pdf`;
  let html = /*html*/ `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="author" content="${locales[lang].name}">
  <title>${locales[lang].name} - CV</title>
  <style>${styles}</style>
</head>
<body>${await cvContent(lang)}</body>
</html>`;

  let page = await renderer.open(`${lang}.html`, html);

  let outPath = path.join(outDir, file);
  await page.pdf({
    path: outPath,
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: pageFooter(locales[lang].name),
    // Chrome's tagged PDF output scrambles the copied text order of this grid layout.
    tagged: false,
  });
  await page.close();
  console.log(`Generated ${outPath}`);
}

await renderer.close();
