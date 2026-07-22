import type { I18nDefinition } from "./types";

/** Set `<html lang="…">`. */
export function applyLocaleToDocument(locale: string): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
}

export function readLocaleFromDocument(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const lang = document.documentElement.lang;
  return lang || undefined;
}

export function applyI18nLocale<L extends string>(
  i18n: I18nDefinition<L>,
  locale: L,
): void {
  if (!i18n.locales.includes(locale)) return;
  applyLocaleToDocument(locale);
}
