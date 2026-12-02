import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { DOCUMENT_MESSAGES } from './document.i18n';
import { provideDocumentLanguage } from './document-language';
import { LanguageService } from './language.service';
import { provideTestLanguage } from './testing';

describe('provideDocumentLanguage', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage('en'), provideDocumentLanguage()] });
    await TestBed.inject(ApplicationInitStatus).donePromise;
  });

  afterEach(() => {
    document.documentElement.lang = 'en';
  });

  it('sets html lang and title for the initial language', () => {
    TestBed.flushEffects();

    expect(document.documentElement.lang).toBe('en');
    expect(TestBed.inject(Title).getTitle()).toBe(DOCUMENT_MESSAGES.en.title);
  });

  it('follows setLanguage', () => {
    TestBed.inject(LanguageService).setLanguage('zh-TW');
    TestBed.flushEffects();

    expect(document.documentElement.lang).toBe('zh-TW');
    expect(TestBed.inject(Title).getTitle()).toBe(DOCUMENT_MESSAGES['zh-TW'].title);
  });
});
