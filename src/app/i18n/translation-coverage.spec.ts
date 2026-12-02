import { ABOUT_MESSAGES } from '../components/about.i18n';
import { LANGUAGE_TOGGLE_MESSAGES } from '../components/language-toggle.i18n';
import { SKILLS_MESSAGES } from '../components/skills.i18n';
import { CHAT_MESSAGES } from '../chat/chat-bubble.i18n';
import { RESUME } from '../data/resume.data';
import { EXPERIENCE_MESSAGES } from '../experience/experience.i18n';
import { NAV_MESSAGES } from '../nav/nav.i18n';
import { PROJECTS_MESSAGES } from '../projects/projects.i18n';
import { PYSPRING_ARCHITECTURE_LABELS } from '../projects/pyspring-architecture.i18n';
import { TALOS_ARCHITECTURE_LABELS } from '../projects/talos-architecture.i18n';
import { WIREGUARD_ARCHITECTURE_LABELS } from '../projects/wireguard-architecture.i18n';
import { DOCUMENT_MESSAGES } from './document.i18n';
import { ResumeContent } from '../data/resume.types';
import { Localized } from './language';
import { findUntranslated, expectTranslated } from './testing';

/** English values that may stay unchanged in zh-TW (product, technology, and company names; code tokens). */
const KEEP_ENGLISH: readonly string[] = [
  'Trend Micro',
  'SRAM',
  'William Chen',
  'Kubernetes',
  'Terraform',
  'Kubernetes API',
  'Application Load Balancer',
  'Network Load Balancer',
  'EC2 + Elastic IP',
  'WireGuard Control Plane',
  '2015 - 2020'
];

/** Language-neutral resume values: ids, URLs, years, and tech-stack badges (equal in both languages by design). */
function resumeNeutralValues(content: ResumeContent): string[] {
  const groups = [
    ...content.experience.flatMap((item) => item.achievementGroups ?? []),
    ...content.experience.flatMap((item) => (item.teams ?? []).flatMap((team) => team.achievementGroups))
  ];
  return [
    content.profile.yearsOfExperience,
    content.profile.linkedin,
    content.profile.github,
    ...content.coreSkills.map((category) => category.id),
    ...groups.flatMap((group) => group.techStack ?? []),
    ...content.projects.flatMap((project) => [
      project.id,
      project.githubUrl,
      project.liveUrl,
      project.projectLink,
      project.imageUrl,
      ...(project.technologies ?? [])
    ]).filter((value): value is string => value !== undefined)
  ];
}

const RESUME_KEEP_ENGLISH: readonly string[] = [
  ...KEEP_ENGLISH,
  ...resumeNeutralValues(RESUME.en),
  // Skill badges that are product, technology, or code names.
  'Helm', 'Docker', 'Docker Compose', 'Ansible', 'GitHub Actions', 'CI/CD', 'Linux', 'AWS', 'Microsoft Azure',
  'Oracle Cloud Infrastructure', 'Ray', 'Prometheus', 'Grafana', 'OpenTelemetry', 'WireGuard', 'Python', 'Go',
  'Java (Spring Boot)', 'TypeScript (Angular)'
];

const TABLES: readonly [string, Localized<unknown>, readonly string[]][] = [
  ['DOCUMENT_MESSAGES', DOCUMENT_MESSAGES, []],
  ['LANGUAGE_TOGGLE_MESSAGES', LANGUAGE_TOGGLE_MESSAGES, []],
  ['NAV_MESSAGES', NAV_MESSAGES, []],
  ['ABOUT_MESSAGES', ABOUT_MESSAGES, []],
  ['SKILLS_MESSAGES', SKILLS_MESSAGES, []],
  ['EXPERIENCE_MESSAGES', EXPERIENCE_MESSAGES, []],
  ['PROJECTS_MESSAGES', PROJECTS_MESSAGES, []],
  ['CHAT_MESSAGES', CHAT_MESSAGES, []],
  ['PYSPRING_ARCHITECTURE_LABELS', PYSPRING_ARCHITECTURE_LABELS, []],
  ['TALOS_ARCHITECTURE_LABELS', TALOS_ARCHITECTURE_LABELS, KEEP_ENGLISH],
  ['WIREGUARD_ARCHITECTURE_LABELS', WIREGUARD_ARCHITECTURE_LABELS, KEEP_ENGLISH],
  ['RESUME', RESUME, RESUME_KEEP_ENGLISH]
];

describe('translation coverage', () => {
  for (const [name, table, keepEnglish] of TABLES) {
    it(`${name}: every zh-TW text differs from English unless kept`, () => {
      expectTranslated(table, keepEnglish);
    });
  }

  describe('negative case', () => {
    const table: Localized<{ a: string; b: string[]; c: (n: number) => string }> = {
      en: { a: 'Hello', b: ['World', 'Kubernetes'], c: (n) => `${n} items` },
      'zh-TW': { a: 'Hello', b: ['世界', 'Kubernetes'], c: (n) => `${n} items` }
    };

    it('names each untranslated leaf path', () => {
      expect(findUntranslated(table, ['Kubernetes'])).toEqual(['zh-TW.a', 'zh-TW.c']);
    });

    it('accepts a leaf in the keepEnglish list', () => {
      expect(findUntranslated(table, ['Hello', '7 items', 'Kubernetes'])).toEqual([]);
    });
  });
});
