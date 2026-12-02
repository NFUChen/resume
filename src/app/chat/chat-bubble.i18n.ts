import { Localized } from '../i18n/language';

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
const zhTW: ChatMessages = {
  greeting: '你好，我是 William 的作品集助理。歡迎詢問他的基礎架構經驗、技能或專案。',
  header: {
    title: '詢問 William',
    subtitle: '履歷與專案助理'
  },
  dialogLabel: '與 William 的作品集助理對話',
  enterZenLabel: '進入專注模式',
  exitZenLabel: '離開專注模式',
  closeLabel: '關閉對話',
  respondingLabel: '助理正在回覆',
  messageInputLabel: '對話訊息',
  messageInputPlaceholder: '詢問經歷或專案...',
  sendLabel: '傳送訊息',
  launcherLabel: '開啟作品集對話',
  emptyReply: '未收到回應，請再試一次。',
  errorMessage: '無法連線至對話服務，請再試一次。'
};

export const CHAT_MESSAGES: Localized<ChatMessages> = { en, 'zh-TW': zhTW };
