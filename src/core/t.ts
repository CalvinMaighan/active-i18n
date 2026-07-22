import type { Dictionary, I18nDefinition, TextVars } from "./types";

export function interpolate(template: string, vars?: TextVars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    if (Object.prototype.hasOwnProperty.call(vars, name)) {
      return String(vars[name]);
    }
    return match;
  });
}

/**
 * SSR-safe lookup. Missing keys fall back to defaultLocale, then the key.
 */
export function translate<L extends string>(
  i18n: I18nDefinition<L>,
  key: string,
  locale: L = i18n.defaultLocale,
  vars?: TextVars,
): string {
  const resolved = i18n.locales.includes(locale) ? locale : i18n.defaultLocale;
  const primary = i18n.dictionaries[resolved]?.[key];
  const fallback = i18n.dictionaries[i18n.defaultLocale]?.[key];
  const template = primary ?? fallback ?? key;
  return interpolate(template, vars);
}

export function dictionaryKeys(dict: Dictionary): string[] {
  return Object.keys(dict);
}
