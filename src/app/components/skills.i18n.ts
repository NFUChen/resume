import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

const en = {
  kicker: 'TECHNICAL TOOLBOX',
  title: 'Core Skills',
  intro: 'Day-to-day tooling across infrastructure automation, multi-cloud operations, AI model serving, and observability.'
};

export type SkillsMessages = typeof en;
const zhTW: SkillsMessages = pendingTranslation(en);

export const SKILLS_MESSAGES: Localized<SkillsMessages> = { en, 'zh-TW': zhTW };
