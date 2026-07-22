import { key } from "active-state";
import {
  applyI18nLocale,
  type I18nDefinition,
} from "active-i18n";

/** Register LOCALE on the active-state catalog. */
export function localeKeys(options?: {
  defaultLocale?: string;
  persist?: boolean;
  shared?: boolean;
}) {
  const persist = options?.persist !== false;
  const shared = options?.shared ?? persist;
  const LOCALE = key("LOCALE", options?.defaultLocale ?? "en", {
    persist,
    shared,
  });
  return { LOCALE };
}

/** Push bus locale onto `<html lang>`. */
export function syncLocaleFromState<L extends string>(
  i18n: I18nDefinition<L>,
  locale: L,
): void {
  applyI18nLocale(i18n, locale);
}
