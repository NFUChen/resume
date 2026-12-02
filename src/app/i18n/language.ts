export const SUPPORTED_LANGUAGES = ['en', 'zh-TW'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';
export type Localized<T> = Readonly<Record<Language, T>>;

export function isLanguage(value: unknown): value is Language {
  return SUPPORTED_LANGUAGES.some((language) => language === value);
}

/** Endonyms for the toggle. These are language names, not translations. */
export const LANGUAGE_LABELS: Localized<{ short: string; full: string }> = {
  en: { short: 'EN', full: 'English' },
  'zh-TW': { short: '中文', full: '繁體中文' }
};
