import { Localized, Language } from './language';

const en = {
  title: 'William Chen - Portfolio'
};

export type DocumentMessages = typeof en;
const zhTW: DocumentMessages = {
  title: 'William Chen - 作品集'
};

export const DOCUMENT_MESSAGES: Localized<DocumentMessages> = { en, 'zh-TW': zhTW };

export function documentTitle(language: Language): string {
  return DOCUMENT_MESSAGES[language].title;
}
