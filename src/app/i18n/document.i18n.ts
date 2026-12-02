import { Localized, Language } from './language';
import { pendingTranslation } from './pending-translation';

const en = {
  title: 'William Chen - Portfolio'
};

export type DocumentMessages = typeof en;
const zhTW: DocumentMessages = pendingTranslation(en);

export const DOCUMENT_MESSAGES: Localized<DocumentMessages> = { en, 'zh-TW': zhTW };

export function documentTitle(language: Language): string {
  return DOCUMENT_MESSAGES[language].title;
}
