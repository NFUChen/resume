import { TestBed } from '@angular/core/testing';
import { RESUME } from '../data/resume.data';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { SkillsComponent } from './skills.component';
import { SKILLS_MESSAGES } from './skills.i18n';

describe('SkillsComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage()] });
  });

  it('renders one card per core skill category in both languages', () => {
    const fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
    for (const language of ['en', 'zh-TW'] as const) {
      TestBed.inject(LanguageService).setLanguage(language);
      fixture.detectChanges();
      const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.skill-card');
      expect(cards.length).toBe(RESUME[language].coreSkills.length);
    }
  });

  it('shows the OpenTelemetry badge with the data spelling', () => {
    const fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('OpenTelemetry');
  });

  it('has a complete translation table', () => {
    expectCompleteTranslation(SKILLS_MESSAGES);
  });
});
