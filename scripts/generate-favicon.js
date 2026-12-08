import fs from 'fs';
import path from 'path';
import { createPageRenderer, styles } from './page-renderer.js';
import { photoUrl } from '../src/static-pages/sections/frame.js';

let outPath = './src/static-pages/copy-images/favicon.png';
let size = 64;

// The top bar userpic (round and grayscale) at the icon size, on a transparent background.
let html = /*html*/ `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>${styles}</style>
  <style>
    :root {
      --userpic-size: ${size}px;
    }

    body {
      background: transparent;
    }
  </style>
</head>
<body><img userpic src="${photoUrl}" alt=""></body>
</html>`;

fs.mkdirSync(path.dirname(outPath), {
  recursive: true,
});

let renderer = await createPageRenderer();
let page = await renderer.open('favicon.html', html);
await page.screenshot({
  path: outPath,
  omitBackground: true,
  clip: {
    x: 0,
    y: 0,
    width: size,
    height: size,
  },
});
await renderer.close();
console.log(`Generated ${outPath}`);
