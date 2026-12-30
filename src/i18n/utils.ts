import { ui, defaultLang, languages, type Lang, type UIKey } from './ui';

export { languages, defaultLang, type Lang, type UIKey };

/** Read the active locale out of the URL path (`/zh/about` → `zh`). */
export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split('/');
  if (segment in ui) return segment as Lang;
  return defaultLang;
}

/**
 * Translator bound to a locale.
 * Pass `vars` to fill `{placeholders}` in a string.
 */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    let value: string = ui[lang][key] ?? ui[defaultLang][key] ?? key;
    if (vars) {
      for (const [name, replacement] of Object.entries(vars)) {
        value = value.replaceAll(`{${name}}`, String(replacement));
      }
    }
    return value;
  };
}

/**
 * Build a locale-aware path. `localizePath('zh', '/about')` → `/zh/about`.
 * Always returns a trailing-slash-free path except for the locale root.
 */
export function localizePath(lang: Lang, path = '/'): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}` : `/${lang}/`;
}

/**
 * The equivalent of the current URL in the other language — this is what makes
 * the switcher keep you on the page you were reading.
 */
export function swapLangPath(url: URL, target: Lang): string {
  const segments = url.pathname.split('/').filter(Boolean);
  if (segments.length && segments[0] in ui) {
    segments[0] = target;
  } else {
    segments.unshift(target);
  }
  return `/${segments.join('/')}${segments.length === 1 ? '/' : ''}`;
}

/** Every locale variant of a page, for hreflang tags. */
export function alternateLinks(url: URL): Array<{ lang: Lang; href: string }> {
  return (Object.keys(languages) as Lang[]).map((lang) => ({
    lang,
    href: swapLangPath(url, lang),
  }));
}
