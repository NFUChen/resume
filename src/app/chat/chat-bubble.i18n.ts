import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

const en = {
  greeting: "Hi, I'm William's portfolio assistant. Ask me about his infrastructure experience, skills, or projects.",
  header: {
    title: 'Ask about William',
    subtitle: 'Resume and project assistant'
  },
  dialogLabel: "Chat with William's portfolio assistant",
  enterZenLabel: 'Enter zen mode',
  exitZenLabel: 'Exit zen mode',
  closeLabel: 'Close chat',
  respondingLabel: 'Assistant is responding',
  messageInputLabel: 'Chat message',
  messageInputPlaceholder: 'Ask about experience or projects...',
  sendLabel: 'Send message',
  launcherLabel: 'Open portfolio chat',
  emptyReply: 'No response was returned. Please try again.',
  errorMessage: 'Unable to reach the chat service. Please try again.'
};

export type ChatMessages = typeof en;
const zhTW: ChatMessages = pendingTranslation(en);

export const CHAT_MESSAGES: Localized<ChatMessages> = { en, 'zh-TW': zhTW };
