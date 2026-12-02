import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

const en = {
  kicker: 'CAREER JOURNEY',
  title: 'Professional Experience & Education',
  sortGroupLabel: 'Sort experience by date',
  sortNewest: 'Newest first',
  sortOldest: 'Oldest first',
  techStackLabel: 'Tech stack'
};

export type ExperienceMessages = typeof en;
const zhTW: ExperienceMessages = pendingTranslation(en);

export const EXPERIENCE_MESSAGES: Localized<ExperienceMessages> = { en, 'zh-TW': zhTW };
