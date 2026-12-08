import { cvContent } from '../static-pages/sections/section.js';
import { locales, defaultLang } from '../static-pages/locales.js';
import graphSceneStyles from '../static-pages/widgets/graph-scene/graph-scene.css.js';

export let ogSize = {
  width: 1200,
  height: 630,
};

// The CV hero in the dark theme: label and name on the left, the graph widget behind them on the right.
let ogStyles = /*css*/ `
body {
  width: ${ogSize.width}px;
  height: ${ogSize.height}px;
  overflow: hidden;
}

[sections] {
  height: 100%;

  & > section {
    display: none;
  }
}

[hero] {
  --type-display: 7rem;

  position: relative;
  height: 100%;
  align-content: center;
  padding: 0 72px 24px;
  border-bottom: 0;

  & > blockquote,
  & > [actions] {
    display: none;
  }

  & > p:first-child {
    font-size: 1.5rem;
    color: var(--muted);
  }

  & > h1 {
    position: relative;
    z-index: 1;
  }

  & > h1 + [aside] {
    position: absolute;
    grid-column: auto;
    grid-row: auto;
    top: 0;
    right: 24px;
    width: 50%;
    height: 100%;
    margin: 0;
  }
}
`;

/**
 * @param {Object} options
 * @param {String} options.styles uilib stylesheet with font URLs the page can load
 * @param {String} options.widgetUrl URL of the graph-scene module
 * @returns {Promise<String>}
 */
export async function ogTemplate({
  styles,
  widgetUrl,
}) {
  return /*html*/ `<!DOCTYPE html>
<html lang="${defaultLang}">
<head>
  <meta charset="UTF-8">
  <title>${locales[defaultLang].name}</title>
  <style>${styles}</style>
  <style>${graphSceneStyles}</style>
  <style>${ogStyles}</style>
  <script type="module" src="${widgetUrl}"></script>
</head>
<body data-theme="dark">${await cvContent(defaultLang)}</body>
</html>`;
}
