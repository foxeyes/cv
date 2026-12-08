// IBM Plex split WOFF2 subsets from https://github.com/IBM/plex (SIL Open Font License, copy-fonts/OFL.txt).
// Latin1 faces cover EN and ES; Cyrillic faces load only for text in their range (RU).
let faces = [
  ['IBM Plex Sans', 'IBMPlexSans-Regular', 400],
  ['IBM Plex Sans', 'IBMPlexSans-Medium', 500],
  ['IBM Plex Mono', 'IBMPlexMono-Regular', 400],
];

let cyrillicRange = 'U+0400-052F, U+2116';

/**
 * @param {String} basePath
 * @returns {String}
 */
export function fontFaces(basePath) {
  return faces.map(([family, file, weight]) => /*css*/ `
@font-face {
  font-family: '${family}';
  src: url('${basePath}${file}-Latin1.woff2') format('woff2');
  font-weight: ${weight};
  font-display: swap;
}

@font-face {
  font-family: '${family}';
  src: url('${basePath}${file}-Cyrillic.woff2') format('woff2');
  font-weight: ${weight};
  font-display: swap;
  unicode-range: ${cyrillicRange};
}
`).join('');
}
