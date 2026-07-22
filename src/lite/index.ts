/**
 * Apply / translate only — no localStorage, no cross-tab sync.
 */
export {
  applyLocaleToDocument,
  localeFromPathname,
  localePath,
  stripLocalePrefix,
  translate,
  type Dictionary,
  type I18nDefinition,
  type TextVars,
} from "active-i18n";

export { defineI18n } from "./define-lite";
