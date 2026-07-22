import { useCallback, useSyncExternalStore } from "react";
import {
  getActiveI18n,
  getLocale,
  setLocale as setLocaleCore,
  t as tCore,
  type TextVars,
} from "active-i18n";

type Listener = () => void;
const listeners = new Set<Listener>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(onChange: Listener): () => void {
  listeners.add(onChange);
  if (typeof MutationObserver !== "undefined" && typeof document !== "undefined") {
    const obs = new MutationObserver(() => onChange());
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => {
      listeners.delete(onChange);
      obs.disconnect();
    };
  }
  return () => {
    listeners.delete(onChange);
  };
}

export type UseTextResult = {
  t: (key: string, vars?: TextVars) => string;
  locale: string;
  setLocale: (locale: string) => void;
  locales: readonly string[];
};

/** Locale + `t` bound to the active `defineI18n` catalog. */
export function useText(): UseTextResult {
  const locale = useSyncExternalStore(subscribe, getLocale, () => {
    return getActiveI18n()?.defaultLocale ?? "en";
  });

  const setLocale = useCallback((next: string) => {
    setLocaleCore(next);
    emit();
  }, []);

  const t = useCallback(
    (key: string, vars?: TextVars) => tCore(key, locale, vars),
    [locale],
  );

  const locales = getActiveI18n()?.locales ?? ["en"];

  return { t, locale, setLocale, locales };
}
