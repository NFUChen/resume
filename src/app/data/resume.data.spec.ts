import { parseResumeText } from '../components/resume-text';
import { SUPPORTED_LANGUAGES } from '../i18n/language';
import { RESUME } from './resume.data';
import { AchievementGroup, GlossaryTerm, ResumeContent } from './resume.types';

const FULL_WIDTH_MARKUP = /＊＊|［［|］］|｜/;

export function markupProblems(text: string, glossary: GlossaryTerm[]): string[] {
  const problems: string[] = [];
  const segments = parseResumeText(text, glossary);
  for (const segment of segments) {
    if (segment.kind === 'text' && /\*\*|\[\[|\]\]/.test(segment.text)) {
      problems.push(`unclosed or malformed marker in "${segment.text}"`);
    }
  }
  if (FULL_WIDTH_MARKUP.test(text)) {
    problems.push('full-width markup character');
  }
  for (const match of text.matchAll(/\[\[(.+?)\]\]/g)) {
    const parts = match[1].split('|');
    if (parts.length > 2 || parts.some(part => part.trim() === '')) {
      problems.push(`bad term marker "${match[0]}"`);
    }
  }
  if (/\[\[\|/.test(text)) {
    problems.push('empty label');
  }
  return problems;
}

interface TextEntry {
  path: string;
  text: string;
  glossary: GlossaryTerm[];
}

function groupEntries(path: string, groups: AchievementGroup[], glossary: GlossaryTerm[]): TextEntry[] {
  return groups.flatMap((group, groupIndex) =>
    group.items.map((text, itemIndex) => ({ path: `${path}.groups[${groupIndex}].items[${itemIndex}]`, text, glossary }))
  );
}

function textEntries(content: ResumeContent): TextEntry[] {
  const entries: TextEntry[] = [];
  content.experience.forEach((item, index) => {
    const base = `experience[${index}]`;
    entries.push({ path: `${base}.summary`, text: item.summary, glossary: [] });
    entries.push(...groupEntries(base, item.achievementGroups ?? [], []));
    (item.achievements ?? []).forEach((text, i) => entries.push({ path: `${base}.achievements[${i}]`, text, glossary: [] }));
    (item.teams ?? []).forEach((team, teamIndex) => {
      const glossary = team.glossary ?? [];
      if (team.summary) {
        entries.push({ path: `${base}.teams[${teamIndex}].summary`, text: team.summary, glossary });
      }
      entries.push(...groupEntries(`${base}.teams[${teamIndex}]`, team.achievementGroups, glossary));
    });
  });
  return entries;
}

function countStrong(text: string, glossary: GlossaryTerm[]): number {
  return parseResumeText(text, glossary).filter(segment => segment.kind === 'strong').length;
}

function termCount(text: string, glossary: GlossaryTerm[]): { markers: number; resolved: number } {
  return {
    markers: Array.from(text.matchAll(/\[\[(.+?)\]\]/g)).length,
    resolved: parseResumeText(text, glossary).filter(segment => segment.kind === 'term').length
  };
}

function textLeaves(value: unknown, path: string, out: { path: string; value: string }[] = []): { path: string; value: string }[] {
  if (typeof value === 'string') {
    out.push({ path, value });
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => textLeaves(item, `${path}[${index}]`, out));
  } else if (typeof value === 'object' && value !== null) {
    for (const [key, item] of Object.entries(value)) {
      textLeaves(item, `${path}.${key}`, out);
    }
  }
  return out;
}

describe('resume data', () => {
  describe('markup checker', () => {
    const glossary: GlossaryTerm[] = [{ term: 'point of presence', definition: 'x' }];
    const bad = ['**70%', '[[PoP|point of presence', '**70%** **90', '［［PoP｜point of presence］］', '＊＊70%＊＊', '[[|point of presence]]'];

    for (const text of bad) {
      it(`rejects ${text}`, () => {
        expect(markupProblems(text, glossary).length).toBeGreaterThan(0);
      });
    }

    it('accepts well-formed markup', () => {
      expect(markupProblems('**70%** of [[PoP|point of presence]]', glossary)).toEqual([]);
    });
  });

  describe('language-neutral fields', () => {
    const en = RESUME.en;

    for (const language of SUPPORTED_LANGUAGES) {
      const other = RESUME[language];

      it(`${language}: skill category ids, urls, and tech stacks equal English`, () => {
        expect(other.coreSkills.map(c => c.id)).toEqual(en.coreSkills.map(c => c.id));
        expect(other.profile.linkedin).toBe(en.profile.linkedin);
        expect(other.profile.github).toBe(en.profile.github);
        expect(other.projects.map(p => [p.id, p.githubUrl, p.liveUrl, p.projectLink, p.imageUrl, p.technologies]))
          .toEqual(en.projects.map(p => [p.id, p.githubUrl, p.liveUrl, p.projectLink, p.imageUrl, p.technologies]));
        const stacks = (c: ResumeContent) => c.experience.map(item => [
          (item.achievementGroups ?? []).map(g => g.techStack),
          (item.teams ?? []).map(t => t.achievementGroups.map(g => g.techStack))
        ]);
        expect(stacks(other)).toEqual(stacks(en));
      });
    }
  });

  describe('inline markup', () => {
    for (const language of SUPPORTED_LANGUAGES) {
      const content = RESUME[language];
      const english = textEntries(RESUME.en);

      it(`${language}: every string is well-formed`, () => {
        for (const entry of textEntries(content)) {
          expect(markupProblems(entry.text, entry.glossary)).withContext(entry.path).toEqual([]);
        }
      });

      it(`${language}: every term marker resolves to a glossary term`, () => {
        for (const entry of textEntries(content)) {
          const { markers, resolved } = termCount(entry.text, entry.glossary);
          expect(resolved).withContext(entry.path).toBe(markers);
        }
      });

      it(`${language}: strong segments match English`, () => {
        const entries = textEntries(content);
        expect(entries.length).toBe(english.length);
        entries.forEach((entry, index) => {
          expect(countStrong(entry.text, entry.glossary)).withContext(entry.path)
            .toBe(countStrong(english[index].text, english[index].glossary));
        });
      });

      it(`${language}: no text is empty`, () => {
        for (const leaf of textLeaves(content, language)) {
          expect(leaf.value.trim().length).withContext(leaf.path).toBeGreaterThan(0);
        }
      });
    }
  });
});
