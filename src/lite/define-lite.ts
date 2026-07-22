import type { DefineI18nInput, I18nDefinition } from "active-i18n";

/** Same shape as `defineI18n`, but forces persist/shared off. */
export function defineI18n<L extends string>(
  input: DefineI18nInput<L>,
): I18nDefinition<L> {
  if (!input.locales.includes(input.defaultLocale)) {
    throw new Error(
      `[active-i18n] defaultLocale "${input.defaultLocale}" not in locales.`,
    );
  }
  return {
    locales: input.locales,
    defaultLocale: input.defaultLocale,
    dictionaries: input.dictionaries,
    persist: false,
    shared: false,
    storagePrefix: input.storagePrefix ?? "active-i18n:",
  };
}
