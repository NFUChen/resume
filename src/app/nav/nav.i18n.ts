import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

const en = {
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills'
};

export type NavMessages = typeof en;
const zhTW: NavMessages = pendingTranslation(en);

export const NAV_MESSAGES: Localized<NavMessages> = { en, 'zh-TW': zhTW };
