import { TOP_VOLCANOES } from '../../../core/volcanoes/famous-volcanoes';
import { detailContentProblems } from './detail-content-check';
import { DETAIL_CONTENT, hasDetailContent } from './index';
import { VolcanoDetailContent } from './volcano-detail-content';

const TODAY = new Date().toISOString().slice(0, 10);
const findVolcano = (id: string) => TOP_VOLCANOES.find((v) => v.id === id);

describe('detail page content', () => {
  const entries = Object.entries(DETAIL_CONTENT);

  it('lists Santorini among the finished detail pages and nothing for volcanoes without one', () => {
    expect(entries.map(([id]) => id)).toContain('santorini');
    expect(hasDetailContent('shasta')).toBe(false);
    expect(hasDetailContent('toString')).toBe(false);
  });

  it.each(entries)('%s passes the quality check', async (id, load) => {
    const content = await load();
    expect(content.id).toBe(id);
    expect({ id, problems: detailContentProblems(content, findVolcano(id), TODAY) }).toEqual({ id, problems: [] });
  });

  describe('quality check', () => {
    let santorini: VolcanoDetailContent;
    const volcano = findVolcano('santorini')!;

    beforeEach(async () => {
      santorini = await DETAIL_CONTENT['santorini']();
    });

    it('reports every flaw of a broken content object', () => {
      const broken: VolcanoDetailContent = {
        ...santorini,
        essentials: santorini.essentials.slice(0, 2),
        facts: [],
        bridges: [{ ...santorini.bridges[0], section: 'more' as never }],
        people: [],
        visit: [{ title: { de: 'x', en: '' }, text: { de: '', en: 'x' } }],
        formation: {
          ...santorini.formation,
          paragraphs: [],
          map: {
            ...santorini.formation.map,
            volcanoes: [{ id: 'atlantis', name: { de: 'A', en: 'A' }, labelOffset: [0, 0], main: true }],
          },
        },
        structure: { ...santorini.structure, parts: [] },
        timeline: [...santorini.timeline].reverse(),
        famousEruption: { ...santorini.famousEruption, paragraphs: [] },
        today: { ...santorini.today, paragraphs: [], asOf: '2999-01-01' },
        sources: [
          { title: { de: 'Ohne Link', en: 'No link' }, publisher: { de: 'X', en: 'X' } },
          { title: { de: 'Bild', en: 'Image' }, publisher: { de: 'X', en: 'X' }, url: 'https://example.org', role: 'image' },
        ],
        lastChecked: '17.12.2026',
      };
      expect(detailContentProblems(broken, volcano, TODAY)).toEqual([
        'Text ohne Deutsch',
        'Text ohne Englisch',
        'Abschnitt leer: entstehung',
        'Abschnitt leer: aufbau',
        'Abschnitt leer: berühmter Ausbruch',
        'Abschnitt leer: Vulkan & Mensch',
        'Abschnitt leer: heute',
        'Das Wichtigste: 3–5 Einträge',
        'Wusstest du?: 2–3 Einträge',
        'Wissens-Brücken: mindestens 2',
        'Wissens-Brücke zu unbekanntem Abschnitt',
        'Zeitleiste nicht zeitlich geordnet',
        'Zeitleiste endet nicht mit dem letzten Ausbruch',
        'Mini-Karte: Vulkan ohne Geodaten',
        'Mini-Karte: Hauptvulkan ist nicht dieser Vulkan',
        'Quelle ohne Herkunft: Ohne Link',
        'Quelle ohne Lizenz: Bild',
        'Quelle fehlt: Vulkandaten',
        'Quelle fehlt: Kartengrundlage',
        'Quelle fehlt: Höhendaten der Mini-Karte',
        'Quelle fehlt: Satellitenfarben der Mini-Karte',
        'Datum ungültig: zuletzt geprüft',
        'Datum in der Zukunft: Stand',
      ]);
    });

    it('names a missing English text on its own', () => {
      const content = { ...santorini, plateSetting: { de: santorini.plateSetting.de, en: ' ' } };
      expect(detailContentProblems(content, volcano, TODAY)).toEqual(['Text ohne Englisch']);
    });

    it('checks the short description in the header', () => {
      expect(detailContentProblems(santorini, { ...volcano, summary: undefined }, TODAY)).toEqual([
        'Kurzbeschreibung fehlt',
      ]);
      const long = { de: 'x'.repeat(161), en: 'x' };
      expect(detailContentProblems(santorini, { ...volcano, summary: long }, TODAY)).toEqual([
        'Kurzbeschreibung über 160 Zeichen',
      ]);
    });

    it('needs the volcano and valid calendar dates', () => {
      expect(detailContentProblems(santorini, undefined, TODAY)).toEqual(['unbekannter Vulkan']);
      expect(detailContentProblems({ ...santorini, lastChecked: '2026-02-31x' }, volcano, TODAY)).toEqual([
        'Datum ungültig: zuletzt geprüft',
      ]);
    });
  });
});
