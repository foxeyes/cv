// Builds each mockup as HTML and renders light/dark desktop and light mobile screenshots.
import fs from 'fs';
import puppeteer from 'puppeteer';

let directions = {
  'a-editorial': await import('./a-editorial.mjs'),
  'b-rounded-grid': await import('./b-rounded-grid.mjs'),
  'c-hybrid': await import('./c-hybrid.mjs'),
};
let fonts = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=IBM+Plex+Sans:wght@400;500&family=Roboto+Condensed:wght@400;500&display=swap';
let outDir = new URL('./renders/', import.meta.url);
fs.mkdirSync(outDir, { recursive: true });

/**
 * @param {any} direction
 * @param {String} theme
 */
function page(direction, theme) {
  return /*html*/ `<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${direction.title}</title>
<link rel="stylesheet" href="${fonts}">
<style>${direction.styles}</style>
</head>
<body>${direction.body(theme)}</body>
</html>`;
}

let browser = await puppeteer.launch();
let desktop = {
  width: 1440,
  height: 1700,
};
let mobile = {
  width: 393,
  height: 1500,
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
};
let shots = [
  ['desktop-light', 'light', desktop],
  ['desktop-dark', 'dark', desktop],
  ['mobile-light', 'light', mobile],
];
for (let [name, direction] of Object.entries(directions)) {
  for (let theme of ['light', 'dark']) {
    fs.writeFileSync(new URL(`./${name}-${theme}.html`, outDir), page(direction, theme));
  }
  for (let [shot, theme, viewport] of shots) {
    let tab = await browser.newPage();
    await tab.setViewport(viewport);
    await tab.goto(new URL(`./${name}-${theme}.html`, outDir).href, { waitUntil: 'networkidle0' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: new URL(`./${name}-${shot}.png`, outDir).pathname });
    await tab.close();
    console.log('rendered', name, shot);
  }
}
await browser.close();
