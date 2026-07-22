/**
 * active-state adapter — locale on the bus; `<ActiveI18n />` sets `<html lang>`.
 *
 * @example
 * export const i18n = defineI18n({ …, persist: false });
 * export const { LOCALE } = localeKeys({ defaultLocale: "en" });
 *
 * <ActiveState init={state} ssr />
 * <ActiveI18n init={i18n} />
 */
export { ActiveI18n, type ActiveI18nProps } from "./active-i18n";
export { localeKeys, syncLocaleFromState } from "./adapter";
