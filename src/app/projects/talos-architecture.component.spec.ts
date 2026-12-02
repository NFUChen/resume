import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { TALOS_ARCHITECTURE_LABELS } from './talos-architecture.i18n';
import { TalosArchitectureComponent } from './talos-architecture.component';

describe('TalosArchitectureComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage()] });
  });

  it('renders the svg with its label in both languages', () => {
    const fixture = TestBed.createComponent(TalosArchitectureComponent);
    fixture.detectChanges();
    for (const language of ['en', 'zh-TW'] as const) {
      TestBed.inject(LanguageService).setLanguage(language);
      fixture.detectChanges();
      const svg = (fixture.nativeElement as HTMLElement).querySelector('svg');
      expect(svg?.getAttribute('aria-label')).toBe(TALOS_ARCHITECTURE_LABELS[language].diagramLabel);
    }
  });

  it('renders the first translated label text from the table', () => {
    const fixture = TestBed.createComponent(TalosArchitectureComponent);
    fixture.detectChanges();
    const english = TALOS_ARCHITECTURE_LABELS.en;
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    for (const [key, value] of Object.entries(english)) {
      if (key !== 'diagramLabel') {
        expect(text).withContext(key).toContain(value);
      }
    }
  });

  it('has a complete translation table', () => {
    expectCompleteTranslation(TALOS_ARCHITECTURE_LABELS);
  });
});
