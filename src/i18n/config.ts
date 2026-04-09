export const LOCALE_COOKIE_NAME = "locale";

export const SUPPORTED_LOCALES = ["en", "es"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | null | undefined): value is Locale {
   return SUPPORTED_LOCALES.includes(value as Locale);
}

export function getOppositeLocale(locale: Locale): Locale {
   return locale === "en" ? "es" : "en";
}
