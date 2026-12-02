import { Localized } from '../i18n/language';
import { RESUME_EN } from './resume.en';
import { RESUME_ZH_TW } from './resume.zh-TW';
import { ResumeContent } from './resume.types';

export const RESUME: Localized<ResumeContent> = { en: RESUME_EN, 'zh-TW': RESUME_ZH_TW };
