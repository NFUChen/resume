import { RESUME } from '../data/resume.data';
import { buildSystemPrompt } from './chat-prompt';
import { CHAT_PROMPT_GOLDEN } from './chat-prompt.golden';

const EN_REPLY_RULE = 'Reply in the language used by the visitor.';

describe('buildSystemPrompt', () => {
  it('matches the golden prompt for the English resume and en', () => {
    expect(buildSystemPrompt(RESUME.en, 'en')).toBe(CHAT_PROMPT_GOLDEN);
  });

  it('contains the English reply rule for en', () => {
    expect(buildSystemPrompt(RESUME.en, 'en')).toContain(EN_REPLY_RULE);
  });

  it('differs from the golden prompt only in the reply-language line for zh-TW', () => {
    const goldenLines = CHAT_PROMPT_GOLDEN.split('\n');
    const lines = buildSystemPrompt(RESUME.en, 'zh-TW').split('\n');
    const changed = lines.filter((line, index) => line !== goldenLines[index]);

    expect(lines.length).toBe(goldenLines.length);
    expect(changed.length).toBe(1);
    expect(goldenLines).toContain(`- ${EN_REPLY_RULE}`);
  });

  it('asks for Traditional Chinese (Taiwan) replies for zh-TW', () => {
    const prompt = buildSystemPrompt(RESUME.en, 'zh-TW');

    expect(prompt).toContain('Reply in Traditional Chinese (Taiwan)');
    expect(prompt).not.toContain(EN_REPLY_RULE);
  });

  it('contains no inline markup', () => {
    for (const language of ['en', 'zh-TW'] as const) {
      const prompt = buildSystemPrompt(RESUME.en, language);

      expect(prompt).not.toContain('**');
      expect(prompt).not.toContain('[[');
    }
  });

  it('uses the English resume content for both languages', () => {
    const english = buildSystemPrompt(RESUME.en, 'en');
    const chinese = buildSystemPrompt(RESUME.en, 'zh-TW');

    expect(chinese).toContain(RESUME.en.profile.summary);
    expect(chinese.replace(/^- The visitor.*$/m, '')).toBe(english.replace(/^- Reply in the language.*$/m, ''));
  });
});
