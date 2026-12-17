import { Localized, Volcano } from '../../../core/volcanoes/volcano';
import { VOLCANOES } from '../../../core/volcanoes/volcanoes';
import { DETAIL_CONTENT, hasDetailContent } from './index';
import { DETAIL_SECTIONS, VolcanoDetailContent } from './volcano-detail-content';

function isFilled(text: Localized): boolean {
  return text.de.trim().length > 0 && text.en.trim().length > 0;
}

/** Sammelt alle zweisprachigen Texte eines Inhalts, egal wie tief sie liegen. */
function collectTexts(value: unknown, out: Localized[] = []): Localized[] {
  if (Array.isArray(value)) value.forEach((item) => collectTexts(item, out));
  else if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    if (typeof record['de'] === 'string' && typeof record['en'] === 'string') out.push(record as unknown as Localized);
    else Object.values(record).forEach((item) => collectTexts(item, out));
  }
  return out;
}

/** Prüft einen Inhalt gegen die Regeln der Spec `volcano-detail-page`; liefert die gefundenen Verstöße. */
function contentProblems(content: VolcanoDetailContent, volcano: Volcano | undefined): string[] {
  const problems: string[] = [];
  if (!volcano) return [`unknown volcano ${content.id}`];
  if (!collectTexts(content).every(isFilled)) problems.push('empty text');
  if (content.essentials.length < 3 || content.essentials.length > 5) problems.push('essentials 3–5');
  if (content.facts.length < 2 || content.facts.length > 3) problems.push('facts 2–3');
  if (content.bridges.length < 2) problems.push('bridges ≥ 2');
  if (content.structure.parts.length === 0) problems.push('cross-section parts');
  if (content.sources.length === 0) problems.push('sources');
  if (!content.sources.some((s) => s.title.en.toLowerCase().includes('image'))) problems.push('image credit in sources');
  if (!isFilled(content.image.alt) || !isFilled(content.image.credit)) problems.push('image alt/credit');

  const years = content.timeline.map((e) => e.from);
  if (years.some((year, i) => i > 0 && year < years[i - 1])) problems.push('timeline order');
  const last = content.timeline.at(-1);
  const lastYear = last ? (last.to ?? last.from) : undefined;
  if (volcano.lastEruption.kind === 'year' && lastYear !== volcano.lastEruption.year) problems.push('timeline end');

  const map = content.formation.map;
  if (map.volcanoes.some((v) => !map.geo.volcanoes[v.id]) || map.volcanoes.filter((v) => v.main).length !== 1) {
    problems.push('map volcanoes');
  }
  const sectionIds = new Set(DETAIL_SECTIONS.map((s) => s.id));
  if (content.bridges.some((b) => !sectionIds.has(b.section))) problems.push('bridge section');
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  if (!iso.test(content.lastChecked) || !iso.test(content.today.asOf)) problems.push('dates');
  return problems;
}

describe('detail page content', () => {
  const entries = Object.entries(DETAIL_CONTENT);

  it('lists Santorini as the first finished detail page and nothing for other volcanoes yet', () => {
    expect(entries.map(([id]) => id)).toEqual(['santorini']);
    expect(hasDetailContent('santorini')).toBe(true);
    expect(hasDetailContent('vesuvius')).toBe(false);
    expect(hasDetailContent('toString')).toBe(false);
  });

  it.each(entries)('%s follows the rules of the detail page spec', async (id, load) => {
    const content = await load();
    expect(content.id).toBe(id);
    expect(contentProblems(content, VOLCANOES.find((v) => v.id === id))).toEqual([]);
  });

  it('reports a broken content object', async () => {
    const santorini = await DETAIL_CONTENT['santorini']();
    const broken: VolcanoDetailContent = {
      ...santorini,
      essentials: santorini.essentials.slice(0, 2),
      facts: [],
      bridges: [],
      people: [{ title: { de: 'x', en: '' }, text: { de: 'x', en: 'x' } }],
      formation: {
        ...santorini.formation,
        map: { ...santorini.formation.map, volcanoes: [{ id: 'atlantis', name: { de: 'A', en: 'A' }, labelOffset: [0, 0] }] },
      },
      timeline: [...santorini.timeline].reverse(),
      sources: [],
      lastChecked: '17.12.2026',
    };
    expect(contentProblems(broken, VOLCANOES.find((v) => v.id === 'santorini'))).toEqual([
      'empty text',
      'essentials 3–5',
      'facts 2–3',
      'bridges ≥ 2',
      'sources',
      'image credit in sources',
      'timeline order',
      'timeline end',
      'map volcanoes',
      'dates',
    ]);
    expect(contentProblems(santorini, undefined)).toEqual(['unknown volcano santorini']);
  });
});
