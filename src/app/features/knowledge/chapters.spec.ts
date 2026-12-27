import { DETAIL_CONTENT } from '../volcano-detail/content';
import { chapterContentProblems } from './chapter-content-check';
import { findChapter, GLOSSARY_ENTRY, KNOWLEDGE_CHAPTERS } from './chapters';
import { HAZARDS } from './content/hazards';
import { INSIDE_THE_EARTH } from './content/inside-the-earth';

const today = new Date().toISOString().slice(0, 10);

describe('KNOWLEDGE_CHAPTERS', () => {
  it('lists the seven chapters in fixed order and the glossary, in both languages', () => {
    expect(KNOWLEDGE_CHAPTERS.map((c) => c.title.de)).toEqual([
      'Die Erde von innen',
      'Wie entsteht ein Vulkan?',
      'Vulkantypen',
      'Wie ein Vulkan ausbricht',
      'Was ein Vulkan ausstößt',
      'Gefahren & Schutz',
      'Vulkane und wir',
    ]);
    expect(GLOSSARY_ENTRY.title).toEqual({ de: 'Glossar', en: 'Glossary' });
    for (const { title, summary } of [...KNOWLEDGE_CHAPTERS, GLOSSARY_ENTRY]) {
      for (const text of [title.de, title.en, summary.de, summary.en]) expect(text.trim()).not.toBe('');
    }
  });

  it('finds chapters by address, but not the glossary, which has its own page', () => {
    expect(findChapter('inside-the-earth')?.title.en).toBe('Inside the Earth');
    expect(findChapter('glossary')).toBeUndefined();
    expect(findChapter('gibt-es-nicht')).toBeUndefined();
  });

  it.each(KNOWLEDGE_CHAPTERS.map(({ id, article }) => ({ id, article })))(
    'has complete content for $id',
    async ({ article }) => {
      expect(chapterContentProblems(await article.load(), today)).toEqual([]);
      expect(article.minutes).toBeLessThanOrEqual(5);
    },
  );

  it('says outside the deeper explanations that the authorities decide in an emergency', () => {
    const { intro, after = [] } = HAZARDS.sections.find((s) => s.id === 'safety')!;
    const text = (language: 'de' | 'en') => [...intro, ...after].map((t) => t[language]).join(' ');
    expect(text('de')).toMatch(/Behörden/);
    expect(text('en')).toMatch(/authorities/);
  });

  describe('knowledge bridges', () => {
    const load = async () =>
      (await Promise.all(Object.values(DETAIL_CONTENT).map((content) => content()))).flatMap((c) =>
        c.bridges.map((bridge) => ({ volcano: c.id, ...bridge })),
      );

    it('all lead to an existing chapter and section', async () => {
      const bridges = await load();
      expect(bridges).toHaveLength(131);
      for (const { volcano, articlePath, articleSection } of bridges) {
        const chapter = findChapter(articlePath.replace('/knowledge/', ''));
        expect(chapter, `${volcano}: ${articlePath}`).toBeDefined();
        const { sections } = await chapter!.article.load();
        if (articleSection) expect(sections.map((s) => s.id), volcano).toContain(articleSection);
      }
      // Ohne Abschnitt nur dort, wo das ganze Kapitel gemeint ist.
      expect(bridges.filter((b) => !b.articleSection).map((b) => b.articlePath)).toEqual(['/knowledge/inside-the-earth']);
    });

    it('use each topic for one chapter only, with one English name', async () => {
      const targets = new Map<string, Set<string>>();
      for (const { topic, articlePath } of await load()) {
        targets.set(topic.de, (targets.get(topic.de) ?? new Set()).add(`${topic.en} ${articlePath}`));
      }
      expect(Object.fromEntries([...targets].map(([topic, set]) => [topic, [...set]]))).toEqual({
        'Aufbau der Erde': ['Structure of the Earth /knowledge/inside-the-earth'],
        Plattentektonik: ['Plate tectonics /knowledge/how-volcanoes-form'],
        Vulkantypen: ['Types of volcanoes /knowledge/volcano-types'],
        Ausbruchsarten: ['Types of eruptions /knowledge/how-volcanoes-erupt'],
        Ausbruchsstärke: ['Size of eruptions /knowledge/how-volcanoes-erupt'],
        'Was ein Vulkan ausstößt': ['What volcanoes eject /knowledge/what-volcanoes-eject'],
        'Gefahren durch Vulkane': ['Volcanic hazards /knowledge/hazards'],
        Vulkanüberwachung: ['Volcano monitoring /knowledge/hazards'],
        Vulkanstatus: ['Volcano status /knowledge/hazards'],
        'Vulkane und Klima': ['Volcanoes and climate /knowledge/volcanoes-and-us'],
      });
    });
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
