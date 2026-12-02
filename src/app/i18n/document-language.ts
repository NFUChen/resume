import { DOCUMENT } from '@angular/common';
import { EnvironmentProviders, effect, inject, provideAppInitializer } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DOCUMENT_MESSAGES } from './document.i18n';
import { LanguageService } from './language.service';

export function provideDocumentLanguage(): EnvironmentProviders {
  return provideAppInitializer(() => {
    const languageService = inject(LanguageService);
    const document = inject(DOCUMENT);
    const title = inject(Title);

    effect(() => {
      const language = languageService.language();
      document.documentElement.lang = language;
      title.setTitle(DOCUMENT_MESSAGES[language].title);
    });
  });
}
