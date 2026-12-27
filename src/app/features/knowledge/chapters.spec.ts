import { DETAIL_CONTENT } from '../volcano-detail/content';
import { chapterContentProblems } from './chapter-content-check';
import { findArticle, KNOWLEDGE_CHAPTERS } from './chapters';
import { INSIDE_THE_EARTH } from './content/inside-the-earth';

const today = new Date().toISOString().slice(0, 10);

describe('KNOWLEDGE_CHAPTERS', () => {
  it('lists the seven chapters and the glossary in fixed order, in both languages', () => {
    expect(KNOWLEDGE_CHAPTERS.map((c) => c.title.de)).toEqual([
      'Die Erde von innen',
      'Wie entsteht ein Vulkan?',
      'Vulkantypen',
      'Wie ein Vulkan ausbricht',
      'Was ein Vulkan ausstößt',
      'Gefahren & Schutz',
      'Vulkane und wir',
      'Glossar',
    ]);
    for (const { title, summary } of KNOWLEDGE_CHAPTERS) {
      for (const text of [title.de, title.en, summary.de, summary.en]) expect(text.trim()).not.toBe('');
    }
  });

  it('finds only finished chapters by address', () => {
    expect(findArticle('inside-the-earth')?.title.en).toBe('Inside the Earth');
    expect(findArticle('what-volcanoes-eject')).toBeUndefined();
    expect(findArticle('gibt-es-nicht')).toBeUndefined();
  });

  it.each(KNOWLEDGE_CHAPTERS.flatMap((c) => (c.article ? [{ id: c.id, article: c.article }] : [])))(
    'has complete content for $id',
    async ({ article }) => {
      expect(chapterContentProblems(await article.load(), today)).toEqual([]);
      expect(article.minutes).toBeLessThanOrEqual(5);
    },
  );

  it('has an article for every bridge about a finished topic, and every linked section exists', async () => {
    const details = await Promise.all(Object.values(DETAIL_CONTENT).map((load) => load()));
    const bridges = details.flatMap((c) => c.bridges.map((bridge) => ({ volcano: c.id, ...bridge })));
    for (const [topics, path, count] of [
      [['Plattentektonik'], '/knowledge/how-volcanoes-form', 45],
      [['Vulkantypen'], '/knowledge/volcano-types', 36],
      [['Ausbruchsarten', 'Ausbruchsstärke'], '/knowledge/how-volcanoes-erupt', 6],
    ] as const) {
      const about = bridges.filter((b) => topics.some((topic) => topic === b.topic.de));
      expect(about, path).toHaveLength(count);
      for (const { volcano, articlePath, articleSection } of about) {
        expect(articlePath, volcano).toBe(path);
        expect(articleSection, volcano).toBeDefined();
      }
    }
    // Themen späterer Kapitel
    expect(bridges.filter((b) => !b.articlePath)).toHaveLength(43);
    for (const { volcano, articlePath, articleSection } of bridges) {
      if (!articleSection) continue;
      const chapter = await findArticle(articlePath!.replace('/knowledge/', ''))!.article!.load();
      expect(chapter.sections.map((s) => s.id), volcano).toContain(articleSection);
    }
  });

  it('is the target of every article link in the knowledge bridges', async () => {
    const contents = await Promise.all(Object.values(DETAIL_CONTENT).map((load) => load()));
    const paths = contents.flatMap((c) => c.bridges.flatMap((b) => b.articlePath ?? []));
    expect(paths).toContain('/knowledge/inside-the-earth');
    for (const path of paths) expect(findArticle(path.replace('/knowledge/', '')), path).toBeDefined();
  });
});

describe('chapterContentProblems', () => {
  it('names every defect of a broken chapter', () => {
    const empty = { de: '', en: ' ' };
    const broken = {
      ...INSIDE_THE_EARTH,
      lead: empty,
      keyPoints: [],
      sections: [{ ...INSIDE_THE_EARTH.sections[0], intro: [], graphic: undefined as never, curious: [] }],
      examples: [{ volcanoId: 'shasta', text: { de: 'Wort '.repeat(901), en: 'word' } }],
      sources: [{ title: { de: 'X', en: 'X' }, publisher: { de: 'Y', en: 'Y' }, role: 'image' as const }],
      lastChecked: '2999-01-01',
    };
    expect(chapterContentProblems(broken, today)).toEqual([
      'Text ohne Deutsch',
      'Text ohne Englisch',
      'Grundtext über 900 Wörter',
      'Das Wichtigste: 3–5 Einträge',
      'Abschnitt ohne Erklärung: layers',
      'Abschnitt ohne Grafik: layers',
      'Abschnitt ohne Vertiefung: layers',
      'Beispielvulkane: mindestens 2',
      'Beispielvulkan ohne Detailseite: shasta',
      'Fachquellen mit Link: mindestens 2',
      'Quelle ohne Link: X',
      'Quelle ohne Lizenz: X',
      'Datum „zuletzt geprüft“ ungültig',
    ]);
    expect(chapterContentProblems({ ...INSIDE_THE_EARTH, sections: [], sources: [] }, today)).toEqual([
      'Kapitel ohne Abschnitte',
      'Fachquellen mit Link: mindestens 2',
      'Quelle fehlt: Kopfbild',
    ]);
  });
});
