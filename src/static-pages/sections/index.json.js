import { locales, languages, routeName, shellTexts } from '../locales.js';

/** @type {Record<String, Object>} */
let routes = {};

for (let lang of languages) {
  routes[routeName(lang)] = {
    src: `./sections/cv/${lang}/`,
    title: locales[lang].name,
    ...shellTexts(lang),
  };
}

routes.cv = {
  ...routes.cv,
  default: true,
};

// No language fields: the shell keeps the previous screen's language for the not-found screen.
routes.notFound = {
  src: './sections/not-found/',
  title: `${locales.en.name} - 404`,
  error: true,
};

export default JSON.stringify({
  routes,
}, null, 2);
