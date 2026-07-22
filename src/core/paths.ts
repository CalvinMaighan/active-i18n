/**
 * Site-relative path helpers. Default locale stays unprefixed;
 * others use `/{locale}/...`.
 */
export function normalizePath(path: string): string {
  if (!path || path === "") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  if (withSlash.length > 1 && withSlash.endsWith("/")) {
    return withSlash.slice(0, -1);
  }
  return withSlash;
}

export function localePath<L extends string>(
  locale: L,
  path: string,
  defaultLocale: L,
): string {
  const normalized = normalizePath(path);
  if (locale === defaultLocale) return normalized;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}

export function stripLocalePrefix<L extends string>(
  path: string,
  locales: readonly L[],
  defaultLocale: L,
): string {
  const normalized = normalizePath(path);
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (normalized === `/${locale}`) return "/";
    if (normalized.startsWith(`/${locale}/`)) {
      return normalized.slice(locale.length + 1) || "/";
    }
  }
  return normalized;
}

export function localeFromPathname<L extends string>(
  path: string,
  locales: readonly L[],
  defaultLocale: L,
): L {
  const normalized = normalizePath(path);
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (normalized === `/${locale}` || normalized.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return defaultLocale;
}
