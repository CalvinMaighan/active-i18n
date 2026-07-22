export {
  defineI18n,
  getActiveI18n,
  getLocale,
  hydrateI18n,
  installLocaleBridge,
  resetI18nRuntime,
  setLocale,
  subscribeLocale,
  syncLocale,
  t,
} from "./define-i18n";
export {
  applyI18nLocale,
  applyLocaleToDocument,
  readLocaleFromDocument,
} from "./document";
export {
  localeFromPathname,
  localePath,
  normalizePath,
  stripLocalePrefix,
} from "./paths";
export { localeStorageKey, readStoredLocale } from "./storage";
export { dictionaryKeys, interpolate, translate } from "./t";
export type {
  DefineI18nInput,
  Dictionary,
  I18nDefinition,
  TextVars,
} from "./types";
