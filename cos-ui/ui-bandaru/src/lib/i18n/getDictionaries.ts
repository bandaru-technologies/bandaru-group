import { Locale, defaultLocale, isValidLocale } from './config';

export async function getDictionary(
  locale: string,
) {
  const validLocale: Locale = isValidLocale(locale)
    ? locale
    : defaultLocale;

  switch (validLocale) {
    case 'fr':
      return (await import('./dictionaries/fr')).default;

    case 'te':
      return (await import('./dictionaries/te')).default;

    case 'en':
    default:
      return (await import('./dictionaries/en')).default;
  }
}
