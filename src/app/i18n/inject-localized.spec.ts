import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectLocalized } from './inject-localized';
import { LanguageService } from './language.service';
import { provideTestLanguage } from './testing';

const TABLE = { en: { hello: 'Hello' }, 'zh-TW': { hello: 'Nihao' } };

@Component({ selector: 'app-localized-probe', standalone: true, template: '' })
class ProbeComponent {
  readonly t = injectLocalized(TABLE);
}

describe('injectLocalized', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage('en')] });
  });

  it('follows setLanguage', () => {
    const probe = TestBed.createComponent(ProbeComponent).componentInstance;
    expect(probe.t().hello).toBe('Hello');

    TestBed.inject(LanguageService).setLanguage('zh-TW');

    expect(probe.t().hello).toBe('Nihao');
  });
});
