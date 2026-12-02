import { Localized } from '../i18n/language';

const en = {
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills'
};

export type NavMessages = typeof en;
const zhTW: NavMessages = {
  about: '關於',
  experience: '經歷',
  projects: '專案',
  skills: '技能'
};

export const NAV_MESSAGES: Localized<NavMessages> = { en, 'zh-TW': zhTW };
