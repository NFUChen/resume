import { DOCUMENT } from '@angular/common';
import { InjectionToken, inject } from '@angular/core';

export interface LanguageEnvironment {
  /** null when storage is blocked. */
  readonly storage: Pick<Storage, 'getItem' | 'setItem'> | null;
  /** navigator.languages */
  readonly preferredLanguages: readonly string[];
  /** location.search */
  readonly queryString: string;
}

function readStorage(view: Window): LanguageEnvironment['storage'] {
  try {
    return view.localStorage;
  } catch (error) {
    console.warn('Language storage is not available.', error);
    return null;
  }
}

export function createBrowserLanguageEnvironment(view: Window | null): LanguageEnvironment {
  if (!view) {
    return { storage: null, preferredLanguages: [], queryString: '' };
  }
  return {
    storage: readStorage(view),
    preferredLanguages: view.navigator?.languages ?? [],
    queryString: view.location?.search ?? ''
  };
}

export const LANGUAGE_ENVIRONMENT = new InjectionToken<LanguageEnvironment>('LANGUAGE_ENVIRONMENT', {
  providedIn: 'root',
  factory: () => createBrowserLanguageEnvironment(inject(DOCUMENT).defaultView)
});
