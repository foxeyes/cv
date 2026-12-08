import fs from 'fs';
import path from 'path';
import { createPageRenderer, styles, projectUrl } from './page-renderer.js';
import { ogTemplate, ogSize } from '../src/og-image/og-template.js';

let outPath = './src/static-pages/copy-images/og.png';
let widgetUrl = new URL('./src/static-pages/widgets/graph-scene/graph-scene.js', projectUrl).href;

fs.mkdirSync(path.dirname(outPath), {
  recursive: true,
});

let renderer = await createPageRenderer();
// Reduced motion draws the graph at its fixed initial angle, so every run gives the same image.
let page = await renderer.open('og.html', await ogTemplate({
  styles,
  widgetUrl,
}), async (page) => {
  await page.setViewport({
    ...ogSize,
    deviceScaleFactor: 1,
  });
  await page.emulateMediaFeatures([
    {
      name: 'prefers-reduced-motion',
      value: 'reduce',
    },
  ]);
});
await page.waitForFunction(() => document.querySelector('graph-scene canvas')?.clientWidth > 0);
await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
await page.screenshot({
  path: outPath,
});
await renderer.close();
console.log(`Generated ${outPath}`);
