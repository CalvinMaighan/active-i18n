export type TextVars = Record<string, string | number>;

/** Flat dictionary: `"nav.home"` → `"Home"` */
export type Dictionary = Record<string, string>;

export type I18nDefinition<L extends string = string> = {
  readonly locales: readonly L[];
  readonly defaultLocale: L;
  readonly dictionaries: Record<L, Dictionary>;
  readonly persist: boolean;
  readonly shared: boolean;
  readonly storagePrefix: string;
};

export type DefineI18nInput<L extends string = string> = {
  locales: readonly L[];
  defaultLocale: L;
  dictionaries: Record<L, Dictionary>;
  /** Default true — remember locale in localStorage. */
  persist?: boolean;
  /** Default true when persist — sync other tabs via `storage`. */
  shared?: boolean;
  storagePrefix?: string;
};
