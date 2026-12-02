import { TestBed } from '@angular/core/testing';
import { Language } from './language';
import { LANGUAGE_ENVIRONMENT, LanguageEnvironment } from './language-environment';
import { LanguageService } from './language.service';
import { createMemoryStorage } from './testing';

function createService(overrides: Partial<LanguageEnvironment>): LanguageService {
  const environment: LanguageEnvironment = {
    storage: createMemoryStorage(),
    preferredLanguages: [],
    queryString: '',
    ...overrides
  };
  TestBed.configureTestingModule({ providers: [{ provide: LANGUAGE_ENVIRONMENT, useValue: environment }] });
  return TestBed.inject(LanguageService);
}

const throwingStorage = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  }
};

describe('LanguageService', () => {
  beforeEach(() => {
    spyOn(console, 'warn');
  });

  it('prefers the query string over storage', () => {
    const service = createService({
      queryString: '?lang=zh-TW',
      storage: createMemoryStorage({ language: 'en' })
    });

    expect(service.language()).toBe('zh-TW');
  });

  it('prefers storage over the navigator languages', () => {
    const service = createService({
      storage: createMemoryStorage({ language: 'en' }),
      preferredLanguages: ['zh-TW']
    });

    expect(service.language()).toBe('en');
  });

  for (const tag of ['zh-HK', 'zh-CN']) {
    it(`maps ${tag} to zh-TW`, () => {
      expect(createService({ preferredLanguages: [tag] }).language()).toBe('zh-TW');
    });
  }

  it('skips unsupported navigator languages and uses en-US as en', () => {
    expect(createService({ preferredLanguages: ['fr', 'en-US'] }).language()).toBe('en');
  });

  it('ignores an unsupported stored value', () => {
    const service = createService({
      storage: createMemoryStorage({ language: 'fr' }),
      preferredLanguages: ['zh-TW']
    });

    expect(service.language()).toBe('zh-TW');
  });

  it('ignores an unsupported query value', () => {
    expect(createService({ queryString: '?lang=fr' }).language()).toBe('en');
  });

  it('falls back to en without any signal', () => {
    expect(createService({}).language()).toBe('en');
  });

  it('writes the language to storage on setLanguage', () => {
    const storage = createMemoryStorage();
    const service = createService({ storage });

    service.setLanguage('zh-TW');

    expect(storage.getItem('language')).toBe('zh-TW');
  });

  it('persists a valid URL language so it survives navigation and reload', () => {
    const storage = createMemoryStorage();
    createService({ queryString: '?lang=zh-TW', storage });

    expect(storage.getItem('language')).toBe('zh-TW');
  });

  it('reports false from setLanguage when storage is null', () => {
    expect(createService({ storage: null }).setLanguage('zh-TW')).toBeFalse();
  });

  it('reports false from setLanguage when storage throws on write', () => {
    expect(createService({ storage: throwingStorage }).setLanguage('zh-TW')).toBeFalse();
  });

  it('reports true from setLanguage when storage works', () => {
    expect(createService({}).setLanguage('zh-TW')).toBeTrue();
  });

  it('updates the signal when storage throws on write', () => {
    const service = createService({ storage: throwingStorage });

    service.setLanguage('zh-TW');

    expect(service.language()).toBe('zh-TW');
  });

  it('falls back to navigator when getItem throws at startup', () => {
    const service = createService({ storage: throwingStorage, preferredLanguages: ['zh-TW'] });

    expect(service.language()).toBe('zh-TW');
  });

  it('falls back to en when getItem throws and navigator has no match', () => {
    expect(createService({ storage: throwingStorage }).language()).toBe('en');
  });

  it('falls back to navigator when storage is null', () => {
    const language: Language = createService({ storage: null, preferredLanguages: ['zh-TW'] }).language();

    expect(language).toBe('zh-TW');
  });
});
