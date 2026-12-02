import { TestBed } from '@angular/core/testing';
import { RESUME } from '../data/resume.data';
import { Language } from '../i18n/language';
import { LanguageService } from '../i18n/language.service';
import { provideTestLanguage } from '../i18n/testing';
import { buildSystemPrompt } from './chat-prompt';
import { ChatService } from './chat.service';

describe('ChatService', () => {
  let fetchSpy: jasmine.Spy;

  beforeEach(() => {
    fetchSpy = spyOn(window, 'fetch').and.resolveTo(new Response('data: [DONE]\n'));
    TestBed.configureTestingModule({ providers: [provideTestLanguage()] });
  });

  async function sentSystemPrompt(): Promise<string> {
    const service = TestBed.inject(ChatService);
    for await (const chunk of service.streamReply([{ role: 'user', content: 'Hi' }], new AbortController().signal)) {
      void chunk;
    }
    const body = JSON.parse((fetchSpy.calls.mostRecent().args[1] as RequestInit).body as string) as {
      messages: Array<{ role: string; content: string }>;
    };
    return body.messages[0].content;
  }

  it('sends the prompt for the English site language', async () => {
    expect(await sentSystemPrompt()).toBe(buildSystemPrompt(RESUME.en, 'en'));
  });

  it('sends the prompt for the active language on each request', async () => {
    TestBed.inject(LanguageService).setLanguage('zh-TW' satisfies Language);

    expect(await sentSystemPrompt()).toBe(buildSystemPrompt(RESUME.en, 'zh-TW'));
  });
});
