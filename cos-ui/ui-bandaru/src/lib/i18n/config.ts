// config.ts
export const locales = ['en', 'fr', 'te'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function isValidLocale(
  locale: string,
): locale is Locale {
  return locales.includes(locale as Locale);
}
