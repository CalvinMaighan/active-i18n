import { useActiveState } from "active-state/react";
import {
  applyI18nLocale,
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
 * Sync bus → `<html lang>`. Mount under `<ActiveState init={state} />`
 * after `localeKeys()` are in that catalog.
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
    const next =
      locale && i18n.locales.includes(locale) ? locale : i18n.defaultLocale;
    applyI18nLocale(i18n, next);
  }, [i18n, locale]);

  return children;
}
