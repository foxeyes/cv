// Renders a uilib demo page (shell plus a structured CV sample) in light/dark desktop and mobile.
import fs from 'fs';
import puppeteer from 'puppeteer';
import { uilib } from '../../src/static-pages/uilib/uilib.js';

let outDir = new URL('./renders/', import.meta.url);
fs.mkdirSync(outDir, { recursive: true });

let photoUrl = 'https://rnd-pro.com/idn/8376fadc-c650-4b74-ea9e-e4e35d545c00/320';

/**
 * @param {String} theme
 */
function page(theme) {
  return /*html*/ `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>uilib demo</title>
<style>${uilib('../../../src/static-pages/copy-fonts/')}</style>
</head>
<body data-theme="${theme}">
  <header top-bar>
    <a href="#"><img userpic src="${photoUrl}" alt="">Alex Matiasevich</a>
    <div switches>
      <span switch><a href="#" aria-current="page">EN</a><a href="#">ES</a><a href="#">RU</a></span>
      <span switch theme-switch><button value="light">Light</button><button value="dark">Dark</button></span>
    </div>
  </header>
  <main>
    <article sections>
      <header hero>
        <p>Lead Product Engineer / Buenos Aires</p>
        <h1>Alex<br>Matiasevich</h1>
        <blockquote><p>I bring a strong technical background, a broad perspective, experience across multiple domains, and a deep understanding of how to build workflows with AI.</p><p>Работаю на всём жизненном цикле продукта: от дизайна до архитектуры сложных систем.</p></blockquote>
        <p actions><a button href="#">Download CV (PDF)</a></p>
      </header>
      <section><h2>Location</h2><p>Buenos Aires, Argentina (GMT-3)</p><p><strong>Open to remote collaboration across time zones.</strong></p></section>
      <section><h2>Skills &amp; Experience</h2><ul cols><li>AI Native Engineering</li><li>R&amp;D</li><li>Team leadership</li><li>Web Components</li><li>Canvas API, SVG, WebGL</li><li>UX/UI Design, Design systems</li><li>Design-in-code</li><li>DevRel</li></ul></section>
      <section><h2>Career Highlights</h2>
        <article><h3><a href="#">RND-PRO.com</a></h3><p><strong>CTO, Tech Lead</strong></p><p><time>2022 - present</time></p><ul><li>Led a team of experienced R&amp;D engineers</li><li>Developed AI-assisted engineering workflows and standards</li></ul></article>
        <article><h3>ZNAPZ (now <a href="#">Naviam</a>)</h3><p><strong>Senior Web Developer</strong></p><p><time>2018 - 2020</time></p><ul><li>Delivered several in-house products end-to-end:<ul><li>Infrastructure monitoring tool</li><li>Asset ordering tool</li></ul></li></ul></article>
        <article><h3>Dressformer</h3><p><strong>Tech lead</strong></p><p><time>2015 - 2016</time></p><p>The goal was to enable online virtual fitting: showing garments on a mannequin configured to match a user's body measurements.</p></article>
      </section>
      <section><h2>Note</h2><blockquote><p>This is only part of my story. Each stage includes achievements, solutions and context that I would be glad to discuss.</p></blockquote></section>
    </article>
    <p status>Loading...</p>
    <p status role="alert">Could not load this section.</p>
  </main>
  <footer page-footer><span>&copy; 2026</span><span>Built with <a href="#">JSDA-Kit</a></span></footer>
</body>
</html>`;
}

let browser = await puppeteer.launch();
let shots = [
  ['desktop-light', 'light', { width: 1440, height: 2000 }],
  ['desktop-dark', 'dark', { width: 1440, height: 2000 }],
  ['mobile-light', 'light', { width: 393, height: 2400, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
];
for (let theme of ['light', 'dark']) {
  fs.writeFileSync(new URL(`./demo-${theme}.html`, outDir), page(theme));
}
for (let [shot, theme, viewport] of shots) {
  let tab = await browser.newPage();
  await tab.setViewport(viewport);
  await tab.goto(new URL(`./demo-${theme}.html`, outDir).href, { waitUntil: 'networkidle0' });
  await tab.evaluate(() => document.fonts.ready);
  let fonts = await tab.evaluate(() => [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family + ' ' + font.weight + ' ' + font.unicodeRange.slice(0, 12)));
  await tab.screenshot({ path: new URL(`./uilib-${shot}.png`, outDir).pathname, fullPage: true });
  await tab.close();
  console.log('rendered', shot, fonts.join(' | '));
}
await browser.close();
