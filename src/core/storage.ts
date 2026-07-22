import type { I18nDefinition } from "./types";

const LOCALE_SUFFIX = "locale";

function canUseStorage(): boolean {
  return typeof globalThis.localStorage !== "undefined";
}

export function localeStorageKey(i18n: I18nDefinition): string {
  return `${i18n.storagePrefix}${LOCALE_SUFFIX}`;
}

export function readStoredLocale<L extends string>(
  i18n: I18nDefinition<L>,
): L | undefined {
  if (!canUseStorage() || !i18n.persist) return undefined;
  try {
    const raw = globalThis.localStorage.getItem(localeStorageKey(i18n));
    if (raw != null && i18n.locales.includes(raw as L)) return raw as L;
    return undefined;
  } catch {
    return undefined;
  }
}

export function writeStoredLocale<L extends string>(
  i18n: I18nDefinition<L>,
  locale: L,
): void {
  if (!canUseStorage() || !i18n.persist) return;
  try {
    globalThis.localStorage.setItem(localeStorageKey(i18n), locale);
  } catch {
    /* quota / private mode */
  }
}
