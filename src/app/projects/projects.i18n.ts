import { Localized } from '../i18n/language';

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
const zhTW: ProjectsMessages = {
  kicker: '建置 · 自動化 · 維運',
  title: '基礎架構專案',
  intro: '以雲端基礎架構、自動化、網路與開發者體驗為核心，兼顧正式環境需求的系統。',
  previousLabel: '上一個專案',
  nextLabel: '下一個專案',
  architecture: '架構',
  highlights: '亮點',
  showLess: '顯示較少',
  showMore: (count: number) => `再顯示 ${count} 項...`,
  viewArchitecture: '檢視架構',
  hideArchitecture: '隱藏架構',
  viewDetails: '檢視詳情',
  liveDemo: '線上展示',
  architectureTitle: (title: string) => `${title} — 架構`
};

export const PROJECTS_MESSAGES: Localized<ProjectsMessages> = { en, 'zh-TW': zhTW };
