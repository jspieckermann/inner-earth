import { VOLCANO_TYPES } from '../volcanoes/volcano';
import { findChapter, KNOWLEDGE_CHAPTERS } from '../../features/knowledge/chapters';
import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { TYPE_KEYS } from '../volcanoes/volcano-format';
import { buildTermIndex, findTerms } from './find-terms';
import { GLOSSARY } from './glossary';

const LANGUAGES = ['de', 'en'] as const;

describe('GLOSSARY', () => {
  it('explains about 60 terms in one short sentence each, in both languages', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(55);
    expect(GLOSSARY.length).toBeLessThanOrEqual(70);
    for (const { id, name, text } of GLOSSARY) {
      expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
      for (const language of LANGUAGES) {
        expect(name[language].trim(), id).not.toBe('');
        // Genau ein Satz: ein Punkt am Ende, keiner davor.
        expect(text[language], id).toMatch(/^[^.!?]+(\d[.,]\d[^.!?]*)*\.$/);
        expect(text[language].split(' ').length, id).toBeLessThanOrEqual(30);
      }
    }
  });

  it('uses every id, name and form only once', () => {
    const unique = (values: readonly string[]) => expect(values.filter((v, i) => values.indexOf(v) !== i)).toEqual([]);
    unique(GLOSSARY.map((entry) => entry.id));
    for (const language of LANGUAGES) {
      unique(GLOSSARY.map((entry) => entry.name[language]));
      unique(GLOSSARY.flatMap((entry) => entry.forms[language]));
    }
  });

  it('links only to chapters and sections that exist', async () => {
    const linked = GLOSSARY.filter((entry) => entry.article);
    expect(linked.length).toBeGreaterThan(GLOSSARY.length / 2);
    for (const { id, article } of linked) {
      const content = await findChapter(article!.chapter)?.article.load();
      expect(content?.sections.map((s) => s.id), id).toContain(article!.section);
    }
  });

  it('contains the types of volcanoes and eruptions and the terms in headings and key points', () => {
    const names = GLOSSARY.map((entry) => entry.name.de);
    expect(names).toEqual(
      expect.arrayContaining([
        ...['Schildvulkan', 'Schichtvulkan', 'Schlackenkegel', 'Lavadom', 'Caldera', 'Supervulkan', 'Spaltenvulkan', 'Unterwasservulkan', 'Vulkanfeld'],
        ...['Hawaiianischer Ausbruch', 'Strombolianischer Ausbruch', 'Vulkanianischer Ausbruch', 'Plinianischer Ausbruch'],
        ...['Magma', 'Lava', 'Hotspot', 'Tektonische Platte', 'Magmakammer', 'Vulkanasche', 'Glutlawine', 'Lahar', 'Vulkanexplosivitätsindex (VEI)'],
      ]),
    );
  });

  it('explains every volcano type that the preview names, except the catch-all', () => {
    for (const type of VOLCANO_TYPES) {
      for (const [language, texts] of [
        ['de', DE],
        ['en', EN],
      ] as const) {
        const [parts] = findTerms([texts[TYPE_KEYS[type]]], buildTermIndex(GLOSSARY, language));
        expect(parts.some((part) => part.entry), `${type} ${language}`).toBe(type !== 'other');
      }
    }
  });

  it.each([
    ['de', 'Eine Platte aus Holz, ein Schild am Weg, der Mantel im Schrank, der Kern der Sache und eine Bombe im Film.'],
    ['de', 'Im Lava-Museum sieht man einen Lavastrom, einen Kraterrand und Ascheregen.'],
    ['de', 'Die Caldera de Taburiente und der Obsidian Cliff sind Orte.'],
    ['en', 'A plate of food, a shield, a mantle of snow, the core of the matter and a bomb.'],
    ['en', 'Obsidian Cliff, Upper Geyser Basin and the Caldera de Taburiente are places.'],
  ] as const)('leaves everyday words and place names alone (%s: %s)', (language, text) => {
    expect(findTerms([text], buildTermIndex(GLOSSARY, language))).toEqual([[{ text }]]);
  });

  it('never changes a text of the chapters', async () => {
    for (const language of LANGUAGES) {
      const index = buildTermIndex(GLOSSARY, language);
      for (const { article } of KNOWLEDGE_CHAPTERS) {
        const texts = (await article.load()).sections.flatMap((s) => s.intro.map((t) => t[language]));
        expect(findTerms(texts, index).map((parts) => parts.map((part) => part.text).join(''))).toEqual(texts);
      }
    }
  });
});
