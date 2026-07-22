import { applyI18nLocale } from "./document";
import { readStoredLocale, writeStoredLocale } from "./storage";
import { translate } from "./t";
import type { DefineI18nInput, I18nDefinition, TextVars } from "./types";

const DEFAULT_PREFIX = "active-i18n:";

let active: I18nDefinition<string> | null = null;
let currentLocale: string | null = null;
let stopShared: (() => void) | null = null;

function startSharedSync(i18n: I18nDefinition<string>): void {
  stopShared?.();
  stopShared = null;
  if (!i18n.shared || typeof globalThis.window === "undefined") return;

  const onStorage = (event: Event) => {
    const e = event as StorageEvent;
    if (e.key !== `${i18n.storagePrefix}locale` || e.newValue == null) return;
    if (!i18n.locales.includes(e.newValue)) return;
    currentLocale = e.newValue;
    applyI18nLocale(i18n, e.newValue);
  };

  globalThis.window.addEventListener("storage", onStorage);
  stopShared = () => globalThis.window.removeEventListener("storage", onStorage);
}

/**
 * Define locales + dictionaries. Main entry persists/shared by default.
 * Use `active-i18n/lite` when you only want `t()`.
 */
export function defineI18n<L extends string>(
  input: DefineI18nInput<L>,
): I18nDefinition<L> {
  if (!input.locales.includes(input.defaultLocale)) {
    throw new Error(
      `[active-i18n] defaultLocale "${input.defaultLocale}" not in locales.`,
    );
  }
  const persist = input.persist !== false;
  const i18n: I18nDefinition<L> = {
    locales: input.locales,
    defaultLocale: input.defaultLocale,
    dictionaries: input.dictionaries,
    persist,
    shared: input.shared ?? persist,
    storagePrefix: input.storagePrefix ?? DEFAULT_PREFIX,
  };
  active = i18n as I18nDefinition<string>;
  currentLocale = null;
  startSharedSync(active);
  return i18n;
}

export function getActiveI18n(): I18nDefinition<string> | null {
  return active;
}

export function getLocale(): string {
  if (currentLocale) return currentLocale;
  const i18n = active;
  if (!i18n) return "en";
  return readStoredLocale(i18n) ?? i18n.defaultLocale;
}

/** Translate with the active i18n + current locale (or explicit locale). */
export function t(key: string, varsOrLocale?: TextVars | string, maybeVars?: TextVars): string {
  const i18n = active;
  if (!i18n) {
    throw new Error("[active-i18n] Call defineI18n() before t().");
  }
  if (typeof varsOrLocale === "string") {
    return translate(i18n, key, varsOrLocale, maybeVars);
  }
  return translate(i18n, key, getLocale(), varsOrLocale);
}

export function setLocale(locale: string, i18n = active): void {
  if (!i18n) {
    throw new Error("[active-i18n] Call defineI18n() before setLocale().");
  }
  if (!i18n.locales.includes(locale)) {
    throw new Error(`[active-i18n] Unknown locale "${locale}".`);
  }
  currentLocale = locale;
  applyI18nLocale(i18n, locale);
  writeStoredLocale(i18n, locale);
}

/** Boot from storage (or default) onto `<html lang>`. */
export function hydrateI18n(i18n: I18nDefinition = active!): void {
  if (!i18n) {
    throw new Error("[active-i18n] Call defineI18n() before hydrateI18n().");
  }
  const locale = readStoredLocale(i18n) ?? i18n.defaultLocale;
  currentLocale = locale;
  applyI18nLocale(i18n, locale);
}

export function resetI18nRuntime(): void {
  stopShared?.();
  stopShared = null;
  active = null;
  currentLocale = null;
}
