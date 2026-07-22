import { afterEach, beforeAll, describe, expect, test } from "bun:test";
import {
  defineI18n,
  getLocale,
  hydrateI18n,
  localePath,
  resetI18nRuntime,
  setLocale,
  t,
  translate,
} from "../src/core";

function installDom() {
  const map = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    value: {
      getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
      setItem: (k: string, v: string) => map.set(k, String(v)),
      removeItem: (k: string) => map.delete(k),
      clear: () => map.clear(),
    },
    configurable: true,
  });
  Object.defineProperty(globalThis, "document", {
    value: {
      documentElement: { lang: "" },
    },
    configurable: true,
  });
  Object.defineProperty(globalThis, "window", {
    value: {
      addEventListener: () => {},
      removeEventListener: () => {},
    },
    configurable: true,
  });
}

beforeAll(() => {
  installDom();
});

afterEach(() => {
  resetI18nRuntime();
  localStorage.clear();
  document.documentElement.lang = "";
});

const dicts = {
  en: {
    "hello": "Hello, {name}",
    "nav.home": "Home",
  },
  fr: {
    "hello": "Bonjour, {name}",
    "nav.home": "Accueil",
  },
} as const;

describe("active-i18n core", () => {
  test("t interpolates and falls back", () => {
    const i18n = defineI18n({
      locales: ["en", "fr"],
      defaultLocale: "en",
      dictionaries: dicts,
    });
    expect(translate(i18n, "hello", "fr", { name: "Ada" })).toBe(
      "Bonjour, Ada",
    );
    expect(translate(i18n, "missing", "fr")).toBe("missing");
  });

  test("setLocale persists and sets html lang", () => {
    defineI18n({
      locales: ["en", "fr"],
      defaultLocale: "en",
      dictionaries: dicts,
    });
    setLocale("fr");
    expect(getLocale()).toBe("fr");
    expect(document.documentElement.lang).toBe("fr");
    expect(localStorage.getItem("active-i18n:locale")).toBe("fr");
    expect(t("nav.home")).toBe("Accueil");
  });

  test("hydrateI18n restores from storage", () => {
    localStorage.setItem("active-i18n:locale", "fr");
    const i18n = defineI18n({
      locales: ["en", "fr"],
      defaultLocale: "en",
      dictionaries: dicts,
    });
    hydrateI18n(i18n);
    expect(getLocale()).toBe("fr");
    expect(document.documentElement.lang).toBe("fr");
  });

  test("localePath prefixes non-default locales", () => {
    expect(localePath("en", "/pricing", "en")).toBe("/pricing");
    expect(localePath("fr", "/pricing", "en")).toBe("/fr/pricing");
  });
});
