import { btk } from './btk';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { id } from './id';
import { jam } from './jam';
import { jv } from './jv';
import { ru } from './ru';
import { extBtk } from './ext/btk';
import { extDe } from './ext/de';
import { extEn } from './ext/en';
import { extEs } from './ext/es';
import { extFr } from './ext/fr';
import { extId } from './ext/id';
import { extJam } from './ext/jam';
import { extJv } from './ext/jv';
import { extRu } from './ext/ru';
import type { LanguageCode, LanguageOption, TranslationBundle } from './types';

const LANGUAGE_STORAGE_KEY = 'bin_there_done_that_lang_v1';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    greeting: 'Selamat datang!',
    regionNote: 'Nasional · Indonesia',
  },
  {
    code: 'jv',
    nativeName: 'Basa Jawa',
    englishName: 'Javanese',
    greeting: 'Sugeng rawuh!',
    regionNote: 'Java · Indonesia',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    greeting: 'Willkommen!',
    regionNote: 'D-A-CH · Europe',
  },
  {
    code: 'btk',
    nativeName: 'Hata Batak',
    englishName: 'Batak',
    greeting: 'Horas!',
    regionNote: 'North Sumatra · Indonesia',
  },
  {
    code: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    greeting: 'Добро пожаловать!',
    regionNote: 'Cyrillic · Eurasia',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    greeting: '¡Bienvenidos!',
    regionNote: 'Español · Global',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    greeting: 'Bienvenue !',
    regionNote: 'Francophonie · Global',
  },
  {
    code: 'jam',
    nativeName: 'Patwa',
    englishName: 'Jamaican Patois',
    greeting: 'Wah gwaan!',
    regionNote: 'Jamaica · Caribbean',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    greeting: 'Welcome!',
    regionNote: 'International',
  },
];

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  id: { ...id, ...extId },
  jv: { ...jv, ...extJv },
  de: { ...de, ...extDe },
  btk: { ...btk, ...extBtk },
  ru: { ...ru, ...extRu },
  es: { ...es, ...extEs },
  fr: { ...fr, ...extFr },
  jam: { ...jam, ...extJam },
  en: { ...en, ...extEn },
};

export function getTranslations(code: LanguageCode): TranslationBundle {
  return TRANSLATIONS[code] ?? TRANSLATIONS.en;
}

export function loadSavedLanguage(): LanguageCode | null {
  try {
    const raw = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (raw && raw in TRANSLATIONS) {
      return raw as LanguageCode;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLanguage(code: LanguageCode): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Ignore storage quota errors
  }
}

export type { LanguageCode, LanguageOption, TranslationBundle };
