import { TestBed } from '@angular/core/testing';
import { RESUME } from '../data/resume.data';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { AboutComponent } from './about.component';
import { ABOUT_MESSAGES } from './about.i18n';

describe('AboutComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage()] });
  });

  it('renders the profile name and one focus item per focus area in both languages', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    for (const language of ['en', 'zh-TW'] as const) {
      TestBed.inject(LanguageService).setLanguage(language);
      fixture.detectChanges();
      expect(element.querySelector('h1')?.textContent?.trim()).toBe(RESUME[language].profile.name);
      expect(element.querySelectorAll('.focus-item').length).toBe(ABOUT_MESSAGES[language].focusAreas.length);
    }
  });

  it('has a complete translation table', () => {
    expectCompleteTranslation(ABOUT_MESSAGES);
  });
});
