import { Injectable, Signal, inject, signal } from '@angular/core';
import { LANGUAGE_ENVIRONMENT, LanguageEnvironment } from './language-environment';
import { DEFAULT_LANGUAGE, Language, isLanguage } from './language';

const STORAGE_KEY = 'language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly environment = inject(LANGUAGE_ENVIRONMENT);
  private readonly active = signal<Language>(this.initialLanguage());

  readonly language: Signal<Language> = this.active.asReadonly();

  constructor() {
    // A valid URL language is an explicit choice, so keep it after navigation drops the query parameter.
    const fromUrl = this.fromQueryString();
    if (fromUrl) {
      this.persist(fromUrl);
    }
  }

  /** Returns true when the choice was saved to storage, false when the URL must carry it. */
  setLanguage(language: Language): boolean {
    this.active.set(language);
    return this.persist(language);
  }

  private persist(language: Language): boolean {
    const storage = this.environment.storage;
    if (!storage) {
      return false;
    }
    try {
      storage.setItem(STORAGE_KEY, language);
      return true;
    } catch (error) {
      console.warn('Could not persist the language choice.', error);
      return false;
    }
  }

  private initialLanguage(): Language {
    return (
      this.fromQueryString() ??
      this.fromStorage() ??
      this.fromPreferredLanguages() ??
      DEFAULT_LANGUAGE
    );
  }

  private fromQueryString(): Language | null {
    const value = new URLSearchParams(this.environment.queryString).get('lang');
    return isLanguage(value) ? value : null;
  }

  private fromStorage(): Language | null {
    try {
      const value = this.environment.storage?.getItem(STORAGE_KEY);
      return isLanguage(value) ? value : null;
    } catch (error) {
      console.warn('Could not read the stored language.', error);
      return null;
    }
  }

  private fromPreferredLanguages(): Language | null {
    return preferredLanguage(this.environment.preferredLanguages);
  }
}

function preferredLanguage(tags: LanguageEnvironment['preferredLanguages']): Language | null {
  for (const tag of tags) {
    const primary = tag.split('-')[0].toLowerCase();
    if (primary === 'zh') return 'zh-TW';
    if (primary === 'en') return 'en';
  }
  return null;
}
