// Shell and screen texts for every site language. CV content itself lives in the section Markdown.
export const locales = {
  en: {
    name: 'Alex Matiasevich',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    light: 'Light',
    dark: 'Dark',
    loadingText: 'Loading...',
    errorText: 'This page could not be loaded.',
    retryText: 'Retry',
    notFound: 'Page not found',
    notFoundAction: 'Open the CV',
    builtWith: 'Built with',
    scrollLabel: 'Page scroll',
    scrollTop: 'Scroll to top',
    scrollCenter: 'Scroll to middle',
    scrollBottom: 'Scroll to bottom',
  },
  es: {
    name: 'Alex Matiasevich',
    languageLabel: 'Idioma',
    themeLabel: 'Tema',
    light: 'Claro',
    dark: 'Oscuro',
    loadingText: 'Cargando...',
    errorText: 'No se pudo cargar esta página.',
    retryText: 'Reintentar',
    notFound: 'Página no encontrada',
    notFoundAction: 'Abrir el CV',
    builtWith: 'Hecho con',
    scrollLabel: 'Desplazamiento',
    scrollTop: 'Ir arriba',
    scrollCenter: 'Ir al centro',
    scrollBottom: 'Ir abajo',
  },
  ru: {
    name: 'Алекс Матиясевич',
    languageLabel: 'Язык',
    themeLabel: 'Тема',
    light: 'Светлая',
    dark: 'Тёмная',
    loadingText: 'Загрузка...',
    errorText: 'Не удалось загрузить страницу.',
    retryText: 'Повторить',
    notFound: 'Страница не найдена',
    notFoundAction: 'Открыть резюме',
    builtWith: 'Сделано на',
    scrollLabel: 'Прокрутка',
    scrollTop: 'Наверх',
    scrollCenter: 'К середине',
    scrollBottom: 'Вниз',
  },
};

/** @typedef {keyof typeof locales} Lang */

export const languages = /** @type {Lang[]} */ (Object.keys(locales));
export const defaultLang = 'en';

/**
 * The CV route of a language; English keeps the plain name, so existing links such as `?cv` and `?cv-es` stay valid.
 * @param {Lang} lang
 * @returns {String}
 */
export function routeName(lang) {
  return lang === defaultLang ? 'cv' : `cv-${lang}`;
}

/**
 * The CV PDF of a language, published in `downloads/pdf/`.
 * @param {Lang} lang
 * @returns {String}
 */
export function pdfName(lang) {
  return `Alex_Matiasevich_CV_${lang.toUpperCase()}.pdf`;
}

/**
 * Route fields besides src, title and the flags reach the shell through ROUTER/params:
 * they carry the screen language and the shell status texts for it.
 * @param {Lang} lang
 */
export function shellTexts(lang) {
  let text = locales[lang];
  return {
    lang,
    loadingText: text.loadingText,
    errorText: text.errorText,
    retryText: text.retryText,
  };
}
