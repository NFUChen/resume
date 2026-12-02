import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatBubbleComponent } from './chat-bubble.component';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { CHAT_MESSAGES } from './chat-bubble.i18n';
import { ChatService } from './chat.service';

describe('ChatBubbleComponent', () => {
  let component: ChatBubbleComponent;
  let streamReply: jasmine.Spy;

  beforeEach(() => {
    streamReply = jasmine.createSpy('streamReply').and.callFake(async function* () {
      yield 'Response';
    });

    TestBed.configureTestingModule({
      imports: [ChatBubbleComponent],
      providers: [provideTestLanguage(), { provide: ChatService, useValue: { streamReply } }]
    });

    component = TestBed.createComponent(ChatBubbleComponent).componentInstance;
    component.input = '測試問題';
  });

  it('toggles zen mode', () => {
    component.toggleZen();

    expect(component.isZen).toBeTrue();

    component.toggleZen();

    expect(component.isZen).toBeFalse();
  });

  it('exits zen mode when Escape is pressed', () => {
    component.isZen = true;

    component.handleEscape();

    expect(component.isZen).toBeFalse();
  });

  it('resets zen mode when chat closes', () => {
    component.toggle();
    component.isZen = true;

    component.toggle();

    expect(component.isZen).toBeFalse();
  });

  it('submits when Enter is pressed outside IME composition', () => {
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      cancelable: true
    });

    component.handleKeydown(event);

    expect(event.defaultPrevented).toBeTrue();
    expect(streamReply).toHaveBeenCalled();
  });

  it('does not submit when Enter confirms an IME candidate', () => {
    component.handleCompositionStart();
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      cancelable: true
    });

    component.handleKeydown(event);

    expect(event.defaultPrevented).toBeFalse();
    expect(streamReply).not.toHaveBeenCalled();
    expect(component.input).toBe('測試問題');
  });

  it('allows Enter submission after composition ends', () => {
    component.handleCompositionStart();
    component.handleCompositionEnd();
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      cancelable: true
    });

    component.handleKeydown(event);

    expect(event.defaultPrevented).toBeTrue();
    expect(streamReply).toHaveBeenCalled();
  });

  it('renders streamed chunks one character at a time', async () => {
    const streamedContents: string[] = [];
    streamReply.and.callFake(async function* () {
      yield 'ABC';
    });
    spyOn(component as unknown as { scrollToBottom: () => void }, 'scrollToBottom').and.callFake(() => {
      const assistantMessage = component.messages.at(-1);
      if (assistantMessage?.role === 'assistant') {
        streamedContents.push(assistantMessage.content);
      }
    });

    await component.sendMessage();

    expect(streamedContents).toEqual(['', 'A', 'AB', 'ABC', 'ABC']);
  });

  describe('localization', () => {
    let fixture: ComponentFixture<ChatBubbleComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(ChatBubbleComponent);
      component = fixture.componentInstance;
      component.toggle();
      fixture.detectChanges();
    });

    const text = () => (fixture.nativeElement as HTMLElement).textContent ?? '';

    it('renders the greeting from the active language', () => {
      expect(text()).toContain(CHAT_MESSAGES.en.greeting);

      TestBed.inject(LanguageService).setLanguage('zh-TW');
      fixture.detectChanges();

      expect(text()).toContain(CHAT_MESSAGES['zh-TW'].greeting);
    });

    it('does not send the greeting in the history', async () => {
      component.input = 'Question';

      await component.sendMessage();

      const history = streamReply.calls.mostRecent().args[0] as Array<{ content: string }>;
      expect(history.map(message => message.content)).toEqual(['Question']);
    });

    it('renders localized error text and logs the technical error', async () => {
      const error = new Error('boom');
      streamReply.and.callFake(async function* () {
        throw error;
      });
      const consoleError = spyOn(console, 'error');
      component.input = 'Question';

      await component.sendMessage();
      fixture.detectChanges();

      expect(text()).toContain(CHAT_MESSAGES.en.errorMessage);
      expect(text()).not.toContain('boom');
      expect(consoleError).toHaveBeenCalledWith('Chat request failed', error);
    });

    it('renders the empty-reply text from the table and excludes it from later history', async () => {
      streamReply.and.callFake(async function* () {
        yield '';
      });
      component.input = 'First';
      await component.sendMessage();
      fixture.detectChanges();

      expect(text()).toContain(CHAT_MESSAGES.en.emptyReply);

      component.input = 'Second';
      await component.sendMessage();

      const history = streamReply.calls.mostRecent().args[0] as Array<{ content: string }>;
      expect(history.map(message => message.content)).toEqual(['First', 'Second']);
    });

    it('sets the dialog aria-label from the active language', () => {
      const dialog = (fixture.nativeElement as HTMLElement).querySelector('[role="dialog"]');

      expect(dialog?.getAttribute('aria-label')).toBe(CHAT_MESSAGES.en.dialogLabel);
    });
  });

  it('has a complete translation table', () => {
    expectCompleteTranslation(CHAT_MESSAGES);
  });
});
