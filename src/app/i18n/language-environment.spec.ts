import { createBrowserLanguageEnvironment } from './language-environment';

describe('createBrowserLanguageEnvironment', () => {
  it('gives null storage when reading localStorage throws', () => {
    spyOn(console, 'warn');
    const view = {
      get localStorage(): Storage {
        throw new DOMException('denied', 'SecurityError');
      },
      navigator: { languages: ['zh-TW'] },
      location: { search: '?lang=en' }
    } as unknown as Window;

    const environment = createBrowserLanguageEnvironment(view);

    expect(environment.storage).toBeNull();
  });

  it('reads languages and query string from the window', () => {
    const view = {
      localStorage: {} as Storage,
      navigator: { languages: ['zh-TW', 'en'] },
      location: { search: '?lang=en' }
    } as unknown as Window;

    const environment = createBrowserLanguageEnvironment(view);

    expect(environment.preferredLanguages).toEqual(['zh-TW', 'en']);
    expect(environment.queryString).toBe('?lang=en');
  });

  it('gives an empty environment without a window', () => {
    expect(createBrowserLanguageEnvironment(null)).toEqual({
      storage: null,
      preferredLanguages: [],
      queryString: ''
    });
  });
});
