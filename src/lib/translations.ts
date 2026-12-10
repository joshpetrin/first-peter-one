import type { Translation } from '@/lib/types';
import asvJson from '@/data/asv.json';
import kjvJson from '@/data/kjv.json';
import webJson from '@/data/web.json';

/**
 * Bundled texts are public domain. To add a translation you have permission
 * to distribute, add a JSON file in src/data and register it in this list.
 */
const bundled = [webJson, kjvJson, asvJson];

export const DEFAULT_TRANSLATION_ID = 'web';

function asTranslation(value: Translation & { source: string }): Translation {
  return {
    id: value.id,
    name: value.name,
    abbreviation: value.abbreviation,
    license: value.license,
    note: value.note,
    verses: value.verses,
  };
}

export const translations: readonly Translation[] = bundled.map(asTranslation);

export function getTranslation(id: string | null | undefined): Translation {
  const found = translations.find((item) => item.id === id);
  if (found) return found;

  const fallback = translations.find((item) => item.id === DEFAULT_TRANSLATION_ID);
  if (!fallback) {
    throw new Error('No translations are bundled.');
  }
  return fallback;
}
