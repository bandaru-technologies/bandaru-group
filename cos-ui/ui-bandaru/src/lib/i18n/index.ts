// lib/i18n/index.ts
// import { getDictionary } from './getDictionary';
import { getDictionary } from './getDictionaries';

import {
  defaultLocale,
  isValidLocale,
} from './config';

export async function getLocaleDictionary(
  locale: string,
) {
  if (!isValidLocale(locale)) {
    return getDictionary(defaultLocale);
  }

  return getDictionary(locale);
}
