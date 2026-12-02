import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { NavComponent } from './nav.component';
import { NAV_MESSAGES } from './nav.i18n';

describe('NavComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavComponent],
      providers: [provideRouter([]), provideTestLanguage('en')]
    }).compileComponents();
  });

  it('renders the language toggle in navbar-end', () => {
    const fixture = TestBed.createComponent(NavComponent);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('.navbar-end app-language-toggle')).not.toBeNull();
  });

  it('re-renders nav labels when the language changes', () => {
    const fixture = TestBed.createComponent(NavComponent);
    const root = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    expect(root.querySelector('.navbar-center .nav-link')?.textContent).toContain(NAV_MESSAGES.en.about);

    TestBed.inject(LanguageService).setLanguage('zh-TW');
    fixture.detectChanges();

    expect(root.querySelector('.navbar-center .nav-link')?.textContent).toContain(NAV_MESSAGES['zh-TW'].about);
  });

  it('keeps the lang query parameter on navigation links', async () => {
    await TestBed.inject(Router).navigateByUrl('/?page=about&lang=zh-TW');
    const fixture = TestBed.createComponent(NavComponent);
    fixture.detectChanges();

    const link = (fixture.nativeElement as HTMLElement).querySelector('.navbar-center .nav-link') as HTMLAnchorElement;

    expect(link.getAttribute('href')).toContain('lang=zh-TW');
  });

  it('has complete translations', () => {
    expectCompleteTranslation(NAV_MESSAGES);
  });
});
