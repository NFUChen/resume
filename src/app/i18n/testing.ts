import { Provider } from '@angular/core';
import { DEFAULT_LANGUAGE, Language, Localized, SUPPORTED_LANGUAGES } from './language';
import { LANGUAGE_ENVIRONMENT, LanguageEnvironment } from './language-environment';

export function createMemoryStorage(initial: Record<string, string> = {}): Pick<Storage, 'getItem' | 'setItem'> {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    }
  };
}

/** Deterministic environment: in-memory storage, given preferred language, empty query string. */
export function provideTestLanguage(
  language: Language = DEFAULT_LANGUAGE,
  overrides: Partial<LanguageEnvironment> = {}
): Provider {
  const environment: LanguageEnvironment = {
    storage: createMemoryStorage(),
    preferredLanguages: [language],
    queryString: '',
    ...overrides
  };
  return { provide: LANGUAGE_ENVIRONMENT, useValue: environment };
}

function isFunctionLeaf(value: unknown): value is (...args: number[]) => unknown {
  return typeof value === 'function';
}

function leafText(value: unknown): unknown {
  return isFunctionLeaf(value) ? value(...Array<number>(value.length).fill(7)) : value;
}

function checkLeaf(path: string, english: unknown, translated: unknown): void {
  if (Array.isArray(english)) {
    expect(Array.isArray(translated)).withContext(`${path} must be an array`).toBeTrue();
    const items = Array.isArray(translated) ? translated : [];
    expect(items.length).withContext(`${path} length`).toBe(english.length);
    english.forEach((item, index) => checkLeaf(`${path}[${index}]`, item, items[index]));
    return;
  }
  if (typeof english === 'object' && english !== null && !isFunctionLeaf(english)) {
    expect(typeof translated).withContext(`${path} must be an object`).toBe('object');
    const record = (translated ?? {}) as Record<string, unknown>;
    for (const [key, value] of Object.entries(english)) {
      checkLeaf(`${path}.${key}`, value, record[key]);
    }
    expect(Object.keys(record).sort()).withContext(`${path} keys`).toEqual(Object.keys(english).sort());
    return;
  }
  expect(typeof translated).withContext(`${path} type`).toBe(typeof english);
  const text = leafText(translated);
  if (typeof text === 'string') {
    expect(text.trim().length).withContext(`${path} must not be empty`).toBeGreaterThan(0);
  }
}

/** Fails when a zh-TW leaf is missing or has a different shape from en, or a required text leaf is empty. */
export function expectCompleteTranslation<T>(table: Localized<T>): void {
  for (const language of SUPPORTED_LANGUAGES) {
    checkLeaf(language, table.en, table[language]);
  }
}

function collectUntranslated(path: string, english: unknown, translated: unknown, keepEnglish: readonly string[], out: string[]): void {
  if (Array.isArray(english)) {
    const items = Array.isArray(translated) ? translated : [];
    english.forEach((item, index) => collectUntranslated(`${path}[${index}]`, item, items[index], keepEnglish, out));
    return;
  }
  if (typeof english === 'object' && english !== null && !isFunctionLeaf(english)) {
    const record = (translated ?? {}) as Record<string, unknown>;
    for (const [key, value] of Object.entries(english)) {
      collectUntranslated(`${path}.${key}`, value, record[key], keepEnglish, out);
    }
    return;
  }
  const englishText = leafText(english);
  if (typeof englishText === 'string' && englishText === leafText(translated) && !keepEnglish.includes(englishText)) {
    out.push(path);
  }
}

/** Paths of zh-TW text leaves that still equal their English leaf and are not in keepEnglish. */
export function findUntranslated<T>(table: Localized<T>, keepEnglish: readonly string[]): string[] {
  const out: string[] = [];
  collectUntranslated('zh-TW', table.en, table['zh-TW'], keepEnglish, out);
  return out;
}

/** Fails and names each leaf path when a zh-TW text leaf equals English and its value is not in keepEnglish. */
export function expectTranslated<T>(table: Localized<T>, keepEnglish: readonly string[]): void {
  for (const path of findUntranslated(table, keepEnglish)) {
    fail(`${path} is still English`);
  }
}
