import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LANGUAGE_ENVIRONMENT } from '../i18n/language-environment';
import { SUPPORTED_LANGUAGES } from '../i18n/language';
import { LanguageService } from '../i18n/language.service';
import { createMemoryStorage, expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { LanguageToggleComponent } from './language-toggle.component';
import { LANGUAGE_TOGGLE_MESSAGES } from './language-toggle.i18n';

describe('LanguageToggleComponent', () => {
  const storage = createMemoryStorage();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanguageToggleComponent],
      providers: [provideRouter([]), provideTestLanguage('en', { storage, queryString: '?page=about&lang=zh-TW' })]
    }).compileComponents();
  });

  function render() {
    const fixture = TestBed.createComponent(LanguageToggleComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    return { fixture, root, buttons: Array.from(root.querySelectorAll('button')) };
  }

  it('renders one button per supported language', () => {
    expect(render().buttons.length).toBe(SUPPORTED_LANGUAGES.length);
  });

  it('sets the group aria-label', () => {
    expect(render().root.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe(
      LANGUAGE_TOGGLE_MESSAGES['zh-TW'].groupLabel
    );
  });

  it('marks only the active button as pressed', () => {
    const { buttons } = render();

    expect(buttons.map((button) => button.getAttribute('aria-pressed'))).toEqual(['false', 'true']);
  });

  it('calls setLanguage on click', () => {
    const service = TestBed.inject(LanguageService);
    const setLanguage = spyOn(service, 'setLanguage').and.callThrough();

    render().buttons[0].click();

    expect(setLanguage).toHaveBeenCalledWith('en');
  });

  it('removes lang from the URL and keeps the toggled language after a reload', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/?page=about&lang=zh-TW');
    const { fixture, buttons } = render();

    buttons[0].click();
    await fixture.whenStable();

    expect(TestBed.inject(Location).path()).toBe('?page=about');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        { provide: LANGUAGE_ENVIRONMENT, useValue: { storage, preferredLanguages: [], queryString: '?page=about' } }
      ]
    });
    expect(TestBed.inject(LanguageService).language()).toBe('en');
  });

  it('keeps lang in the URL when storage is unavailable', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [LanguageToggleComponent],
      providers: [provideRouter([]), provideTestLanguage('en', { storage: null, queryString: '?page=about' })]
    }).compileComponents();
    await TestBed.inject(Router).navigateByUrl('/?page=about');
    const { fixture, buttons } = render();

    buttons[1].click();
    await fixture.whenStable();

    expect(TestBed.inject(Location).path()).toBe('?page=about&lang=zh-TW');
  });

  it('has complete translations', () => {
    expectCompleteTranslation(LANGUAGE_TOGGLE_MESSAGES);
  });
});
