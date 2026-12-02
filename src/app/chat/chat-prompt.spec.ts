import { RESUME } from '../data/resume.data';
import { buildSystemPrompt } from './chat-prompt';
import { CHAT_PROMPT_GOLDEN } from './chat-prompt.golden';

describe('buildSystemPrompt', () => {
  it('matches the golden prompt for the English resume', () => {
    expect(buildSystemPrompt(RESUME.en)).toBe(CHAT_PROMPT_GOLDEN);
  });
});
