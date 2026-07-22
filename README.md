# active-i18n

Tiny typed i18n — dictionaries, `t()`, locale on `<html lang>`. Persist + cross-tab sync **on by default**.

Companion to [`active-state`](https://github.com/CalvinMaighan/active-state) and [`active-theme`](https://github.com/CalvinMaighan/active-theme).

## Install

```bash
bunx add active-i18n
```

## Quick start (standalone)

```ts
import { defineI18n, hydrateI18n, setLocale, t } from "active-i18n";

export const i18n = defineI18n({
  locales: ["en", "fr"],
  defaultLocale: "en",
  dictionaries: {
    en: { "nav.home": "Home", "hello": "Hello, {name}" },
    fr: { "nav.home": "Accueil", "hello": "Bonjour, {name}" },
  },
});

hydrateI18n(i18n);
setLocale("fr");
t("hello", { name: "Ada" }); // "Bonjour, Ada"
```

```tsx
import { useText } from "active-i18n/react";

const { t, locale, setLocale } = useText();
t("nav.home");
```

## With active-state (recommended when you already have a bus)

```ts
// client/i18n.ts
import { catalog } from "active-state";
import { defineI18n } from "active-i18n";
import { localeKeys } from "active-i18n/state";

export const i18n = defineI18n({
  locales: ["en", "fr"],
  defaultLocale: "en",
  dictionaries: { en: { … }, fr: { … } },
  persist: false, // bus owns storage
});

export const { LOCALE } = localeKeys({ defaultLocale: "en" });
export const i18nState = catalog(LOCALE);
```

```tsx
// app/layout.tsx
import { state } from "client/state";
import { i18n } from "client/i18n";
import { ActiveState } from "active-state/react";
import { ActiveI18n } from "active-i18n/state";

<>
  <ActiveState init={state} ssr />
  <ActiveI18n init={i18n} />
  {children}
</>
```

```tsx
import { useText } from "active-i18n/react";

// Works anywhere under <ActiveI18n /> — same `t`, bus-backed setLocale
const { t, setLocale } = useText();
t("nav.home");
setLocale("fr");
```

## Entries

| Import | Role |
| --- | --- |
| `active-i18n` | Full engine — `t` + persist + shared |
| `active-i18n/lite` | `translate` / paths only — no storage |
| `active-i18n/react` | `useText()` — standalone or with `<ActiveI18n />` |
| `active-i18n/state` | `<ActiveI18n init={i18n} />` + `localeKeys()` |

Path helpers: `localePath`, `stripLocalePrefix`, `localeFromPathname` (default locale unprefixed).

## Scripts

```bash
bun run build
bun test
```

## License

MIT
