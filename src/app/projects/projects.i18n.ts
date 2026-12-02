import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

const en = {
  kicker: 'BUILD · AUTOMATE · OPERATE',
  title: 'Infrastructure Projects',
  intro: 'Production-minded systems built around cloud infrastructure, automation, networking, and developer experience.',
  previousLabel: 'Previous project',
  nextLabel: 'Next project',
  architecture: 'Architecture',
  highlights: 'Highlights',
  showLess: 'Show less',
  showMore: (count: number) => `Show ${count} more...`,
  viewArchitecture: 'View architecture',
  hideArchitecture: 'Hide architecture',
  viewDetails: 'View details',
  liveDemo: 'Live Demo',
  architectureTitle: (title: string) => `${title} — Architecture`
};

export type ProjectsMessages = typeof en;
const zhTW: ProjectsMessages = pendingTranslation(en);

export const PROJECTS_MESSAGES: Localized<ProjectsMessages> = { en, 'zh-TW': zhTW };
