import { Localized } from '../i18n/language';

const en = {
  groupLabel: 'Language'
};

export type LanguageToggleMessages = typeof en;
const zhTW: LanguageToggleMessages = {
  groupLabel: '語言'
};

export const LANGUAGE_TOGGLE_MESSAGES: Localized<LanguageToggleMessages> = { en, 'zh-TW': zhTW };
