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

/** Paths where the translation lacks, or adds, a field compared with English. Optional fields included. */
function structureDifferences(english: unknown, translated: unknown, path: string): string[] {
  if (Array.isArray(english)) {
    const items: unknown[] = Array.isArray(translated) ? translated : [];
    const lengthProblem = items.length === english.length ? [] : [`${path} length differs`];
    return [...lengthProblem, ...english.flatMap((item, index) => structureDifferences(item, items[index], `${path}[${index}]`))];
  }
  if (typeof english === 'object' && english !== null) {
    const record = (typeof translated === 'object' && translated !== null ? translated : {}) as Record<string, unknown>;
    const missing = Object.keys(english).filter(key => !(key in record)).map(key => `${path}.${key} is missing`);
    const extra = Object.keys(record).filter(key => !(key in english)).map(key => `${path}.${key} is extra`);
    const nested = Object.entries(english).filter(([key]) => key in record)
      .flatMap(([key, value]) => structureDifferences(value, record[key], `${path}.${key}`));
    return [...missing, ...extra, ...nested];
  }
  return [];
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

      it(`${language}: skill category ids, urls, and experience tech stacks equal English`, () => {
        expect(other.coreSkills.map(c => c.id)).toEqual(en.coreSkills.map(c => c.id));
        expect(other.profile.linkedin).toBe(en.profile.linkedin);
        expect(other.profile.github).toBe(en.profile.github);
        expect(other.projects.map(p => [p.id, p.githubUrl, p.liveUrl, p.projectLink, p.imageUrl]))
          .toEqual(en.projects.map(p => [p.id, p.githubUrl, p.liveUrl, p.projectLink, p.imageUrl]));
        expect(other.projects.map(p => p.technologies?.length)).toEqual(en.projects.map(p => p.technologies?.length));
        const stacks = (c: ResumeContent) => c.experience.map(item => [
          (item.achievementGroups ?? []).map(g => g.techStack),
          (item.teams ?? []).map(t => t.achievementGroups.map(g => g.techStack))
        ]);
        expect(stacks(other)).toEqual(stacks(en));
      });
    }
  });

  describe('structure', () => {
    it('zh-TW has every field that English has, including optional ones', () => {
      expect(structureDifferences(RESUME.en, RESUME['zh-TW'], 'resume')).toEqual([]);
    });

    it('reports an optional field that is missing from the translation', () => {
      const en = { id: 'p', items: [{ title: 'T', period: 'P' }] };
      const zh = { id: 'p', items: [{ title: '標題' }] };

      expect(structureDifferences(en, zh, 'p')).toEqual(['p.items[0].period is missing']);
    });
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
