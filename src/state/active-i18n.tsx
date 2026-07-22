import { set as setState } from "active-state";
import { useActiveState } from "active-state/react";
import {
  installLocaleBridge,
  syncLocale,
  type I18nDefinition,
} from "active-i18n";
import { useLayoutEffect, type ReactNode } from "react";

export type ActiveI18nProps<L extends string = string> = {
  /** Catalog from `defineI18n({ …, persist: false })`. */
  init: I18nDefinition<L>;
  /** active-state key for locale. Default `"LOCALE"`. */
  localeKey?: string;
  children?: ReactNode;
};

/**
 * Sync bus → runtime + `<html lang>`. Mount under `<ActiveState init={state} />`
 * after `localeKeys()` are in that catalog.
 *
 * Installs a bridge so `useText().setLocale` / `setLocale` write the bus.
 *
 * @example
 * <ActiveState init={state} ssr />
 * <ActiveI18n init={i18n} />
 */
export function ActiveI18n<L extends string>({
  init: i18n,
  localeKey = "LOCALE",
  children = null,
}: ActiveI18nProps<L>): ReactNode {
  const [locale] = useActiveState<L>(localeKey);

  useLayoutEffect(() => {
    return installLocaleBridge((next) => {
      setState<L>(localeKey, next as L);
    });
  }, [localeKey]);

  useLayoutEffect(() => {
    const next =
      locale && i18n.locales.includes(locale) ? locale : i18n.defaultLocale;
    syncLocale(next, i18n);
  }, [i18n, locale]);

  return children;
}
