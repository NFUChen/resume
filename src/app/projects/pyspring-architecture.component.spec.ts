import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { PYSPRING_ARCHITECTURE_LABELS } from './pyspring-architecture.i18n';
import { PySpringArchitectureComponent } from './pyspring-architecture.component';

describe('PySpringArchitectureComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage()] });
  });

  it('renders the svg with its label in both languages', () => {
    const fixture = TestBed.createComponent(PySpringArchitectureComponent);
    fixture.detectChanges();
    for (const language of ['en', 'zh-TW'] as const) {
      TestBed.inject(LanguageService).setLanguage(language);
      fixture.detectChanges();
      const svg = (fixture.nativeElement as HTMLElement).querySelector('svg');
      expect(svg?.getAttribute('aria-label')).toBe(PYSPRING_ARCHITECTURE_LABELS[language].diagramLabel);
    }
  });

  it('renders the first translated label text from the table', () => {
    const fixture = TestBed.createComponent(PySpringArchitectureComponent);
    fixture.detectChanges();
    const english = PYSPRING_ARCHITECTURE_LABELS.en;
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    for (const [key, value] of Object.entries(english)) {
      if (key !== 'diagramLabel') {
        expect(text).withContext(key).toContain(value);
      }
    }
  });

  it('has a complete translation table', () => {
    expectCompleteTranslation(PYSPRING_ARCHITECTURE_LABELS);
  });
});
