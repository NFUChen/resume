import { Signal, computed, inject } from '@angular/core';
import { Localized } from './language';
import { LanguageService } from './language.service';

/** Call in an injection context. Returns the entry of `table` for the active language. */
export function injectLocalized<T>(table: Localized<T>): Signal<T> {
  const languageService = inject(LanguageService);
  return computed(() => table[languageService.language()]);
}
