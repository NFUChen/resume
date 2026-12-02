import { Localized } from '../i18n/language';

const en = {
  kicker: 'CAREER JOURNEY',
  title: 'Professional Experience & Education',
  sortGroupLabel: 'Sort experience by date',
  sortNewest: 'Newest first',
  sortOldest: 'Oldest first',
  techStackLabel: 'Tech stack'
};

export type ExperienceMessages = typeof en;
const zhTW: ExperienceMessages = {
  kicker: '職涯歷程',
  title: '工作經歷與學歷',
  sortGroupLabel: '依日期排序經歷',
  sortNewest: '由新到舊',
  sortOldest: '由舊到新',
  techStackLabel: '技術堆疊'
};

export const EXPERIENCE_MESSAGES: Localized<ExperienceMessages> = { en, 'zh-TW': zhTW };
