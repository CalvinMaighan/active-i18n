import { useCallback, useSyncExternalStore } from "react";
import {
  getActiveI18n,
  getLocale,
  setLocale as setLocaleCore,
  subscribeLocale,
  t as tCore,
  type TextVars,
} from "active-i18n";

export type UseTextResult = {
  t: (key: string, vars?: TextVars) => string;
  locale: string;
  setLocale: (locale: string) => void;
  locales: readonly string[];
};

/** Locale + `t` bound to the active `defineI18n` catalog. Works with standalone or `<ActiveI18n />`. */
export function useText(): UseTextResult {
  const locale = useSyncExternalStore(subscribeLocale, getLocale, () => {
    return getActiveI18n()?.defaultLocale ?? "en";
  });

  const setLocale = useCallback((next: string) => {
    setLocaleCore(next);
  }, []);

  const t = useCallback(
    (key: string, vars?: TextVars) => tCore(key, locale, vars),
    [locale],
  );

  const locales = getActiveI18n()?.locales ?? ["en"];

  return { t, locale, setLocale, locales };
}
