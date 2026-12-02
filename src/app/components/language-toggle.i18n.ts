import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

const en = {
  groupLabel: 'Language'
};

export type LanguageToggleMessages = typeof en;
const zhTW: LanguageToggleMessages = pendingTranslation(en);

export const LANGUAGE_TOGGLE_MESSAGES: Localized<LanguageToggleMessages> = { en, 'zh-TW': zhTW };
