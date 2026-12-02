export interface AchievementGroup {
  category: string;
  items: string[];
  techStack?: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface TeamSection {
  name: string;
  summary?: string;
  glossary?: GlossaryTerm[];
  achievementGroups: AchievementGroup[];
}

export interface ExperienceItem {
  period: string;
  title: string;
  role: string;
  summary: string;
  achievements?: string[];
  achievementGroups?: AchievementGroup[];
  teams?: TeamSection[];
}

export interface ResumeProject {
  id: string;
  title: string;
  period?: string;
  description?: string;
  technologies?: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  architecture?: string;
  features?: string[];
  tooltip?: string;
  overview?: string;
  projectLink?: string;
  buttonText?: string;
  architectureSummary?: string;
}

export type SkillCategoryId =
  | 'containers'
  | 'infrastructure'
  | 'cloud'
  | 'ai'
  | 'observability'
  | 'networking'
  | 'programming';

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  items: string[];
}

export interface ResumeProfile {
  name: string;
  headline: string;
  focus: string[];
  location: string;
  availability: string;
  yearsOfExperience: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface ResumeContent {
  profile: ResumeProfile;
  coreSkills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ResumeProject[];
}
