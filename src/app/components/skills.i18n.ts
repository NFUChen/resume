import { Localized } from '../i18n/language';

const en = {
  kicker: 'TECHNICAL TOOLBOX',
  title: 'Core Skills',
  intro: 'Day-to-day tooling across infrastructure automation, multi-cloud operations, AI model serving, and observability.'
};

export type SkillsMessages = typeof en;
const zhTW: SkillsMessages = {
  kicker: '技術工具箱',
  title: '核心技能',
  intro: '涵蓋基礎架構自動化、多雲維運、AI 模型服務與可觀測性的日常工具。'
};

export const SKILLS_MESSAGES: Localized<SkillsMessages> = { en, 'zh-TW': zhTW };
