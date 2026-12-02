import { Component, Signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { injectLocalized } from '../i18n/inject-localized';
import { LANGUAGE_LABELS, Language, SUPPORTED_LANGUAGES } from '../i18n/language';
import { LanguageService } from '../i18n/language.service';
import { LANGUAGE_TOGGLE_MESSAGES, LanguageToggleMessages } from './language-toggle.i18n';

@Component({
  selector: 'app-language-toggle',
  standalone: true,
  template: `
    <div class="join" role="group" [attr.aria-label]="t().groupLabel">
      @for (language of languages; track language) {
        <button
          type="button"
          class="btn btn-ghost btn-sm join-item"
          [class.btn-active]="current() === language"
          [attr.lang]="language"
          [attr.aria-pressed]="current() === language"
          [attr.title]="labels[language].full"
          (click)="select(language)">
          {{ labels[language].short }}
        </button>
      }
    </div>
  `
})
export class LanguageToggleComponent {
  private readonly languageService = inject(LanguageService);
  private readonly router = inject(Router);

  protected readonly languages = SUPPORTED_LANGUAGES;
  protected readonly labels = LANGUAGE_LABELS;
  protected readonly current: Signal<Language> = this.languageService.language;
  protected readonly t: Signal<LanguageToggleMessages> = injectLocalized(LANGUAGE_TOGGLE_MESSAGES);

  select(language: Language): void {
    const persisted = this.languageService.setLanguage(language);
    // Without working storage the URL is the only place the choice can survive a reload.
    void this.router.navigate([], {
      queryParams: { lang: persisted ? null : language },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }
}
