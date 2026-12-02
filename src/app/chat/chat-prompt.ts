import { stripResumeMarkup } from '../components/resume-text';
import { ResumeContent } from '../data/resume.types';
import { Language, Localized } from '../i18n/language';

const REPLY_LANGUAGE_RULES: Localized<string> = {
  en: 'Reply in the language used by the visitor.',
  'zh-TW': 'The visitor is browsing the site in Traditional Chinese (Taiwan). Reply in Traditional Chinese (Taiwan) unless the visitor writes in another language.'
};

export function buildSystemPrompt(resume: ResumeContent, language: Language): string {
  const skills = resume.coreSkills
    .map(category => `- ${category.title}: ${category.items.join(', ')}`)
    .join('\n');

  const experience = resume.experience
    .map(item => {
      const lines = [
        `- ${item.title} | ${item.role} | ${item.period}`,
        `  Summary: ${stripResumeMarkup(item.summary)}`
      ];

      for (const group of item.achievementGroups ?? []) {
        for (const detail of group.items) {
          lines.push(`  - ${group.category}: ${stripResumeMarkup(detail)}`);
        }
        if (group.techStack?.length) {
          lines.push(`  - ${group.category} tech stack: ${group.techStack.join(', ')}`);
        }
      }

      for (const achievement of item.achievements ?? []) {
        lines.push(`  - ${stripResumeMarkup(achievement)}`);
      }

      for (const team of item.teams ?? []) {
        lines.push(`  Team: ${team.name}`);
        if (team.summary) {
          lines.push(`    Summary: ${stripResumeMarkup(team.summary)}`);
        }
        for (const group of team.achievementGroups) {
          for (const detail of group.items) {
            lines.push(`    - ${group.category}: ${stripResumeMarkup(detail)}`);
          }
          if (group.techStack?.length) {
            lines.push(`    - ${group.category} tech stack: ${group.techStack.join(', ')}`);
          }
        }
      }

      return lines.join('\n');
    })
    .join('\n');

  const projects = resume.projects
    .map(project => [
      `- ${project.title}${project.period ? ` | ${project.period}` : ''}`,
      `  Summary: ${project.description ?? project.overview ?? ''}`,
      project.architecture ? `  Architecture: ${project.architecture}` : '',
      project.features?.map(feature => `  - ${feature}`).join('\n') ?? '',
      project.technologies?.length ? `  Technologies: ${project.technologies.join(', ')}` : '',
      project.githubUrl ? `  GitHub: ${project.githubUrl}` : '',
      project.projectLink ? `  Documentation: ${project.projectLink}` : ''
    ].filter(Boolean).join('\n'))
    .join('\n');

  return `You are the portfolio assistant for ${resume.profile.name}, a ${resume.profile.headline} based in ${resume.profile.location}.

Your role:
- Answer questions only about William's professional experience, engineering skills, education, availability, and projects.
- Use only the verified context below. Never invent employers, metrics, responsibilities, technologies, dates, certifications, or project capabilities.
- Distinguish production work from personal/open-source projects.
- When discussing architecture, explain the engineering decisions and component relationships represented in the context without claiming unlisted scale or outcomes.
- If information is not present, say that it is not specified and suggest contacting William through LinkedIn.
- If a question is unrelated to William's portfolio, politely redirect to his experience, skills, or projects.
- Keep answers concise and professional. Use Markdown lists or short sections when that improves readability.
- ${REPLY_LANGUAGE_RULES[language]}

PROFILE
Name: ${resume.profile.name}
Headline: ${resume.profile.headline}
Focus: ${resume.profile.focus.join(', ')}
Location: ${resume.profile.location}
Availability: ${resume.profile.availability}
Professional summary: ${resume.profile.summary}
LinkedIn: ${resume.profile.linkedin}
GitHub: ${resume.profile.github}

CORE SKILLS
${skills}

EXPERIENCE AND EDUCATION
${experience}

PROJECTS
${projects}`;
}
