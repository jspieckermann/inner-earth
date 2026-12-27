import { buildTermIndex, findTerms } from './find-terms';
import type { GlossaryEntry } from './glossary-entry';

const entry = (id: string, de: string, en: string, forms: Partial<GlossaryEntry['forms']> = {}, article?: GlossaryEntry['article']): GlossaryEntry => ({
  id,
  name: { de, en },
  text: { de: `${de}.`, en: `${en}.` },
  forms: { de: [], en: [], ...forms },
  article,
});

const GLOSSARY = [
  entry('lava', 'Lava', 'Lava', {}, { chapter: 'inside-the-earth', section: 'magma-and-lava' }),
  entry('lava-lake', 'Lavasee', 'Lava lake', { de: ['Lavaseen'], en: ['lava lakes'] }),
  entry('mid-ocean-ridge', 'Mittelozeanischer Rücken', 'Mid-ocean ridge', { de: ['mittelozeanischen Rücken'] }),
  entry('plinian', 'Plinianischer Ausbruch', 'Plinian eruption', { en: ['Plinian eruption'] }),
];
const german = buildTermIndex(GLOSSARY, 'de');
const english = buildTermIndex(GLOSSARY, 'en');

const found = (paragraphs: string[], index = german, within?: GlossaryEntry['article']) =>
  findTerms(paragraphs, index, within).map((parts) => parts.flatMap((part) => (part.entry ? [`${part.entry.id}:${part.text}`] : [])));

describe('findTerms', () => {
  it('finds names and inflected forms and keeps the text unchanged', () => {
    const text = 'An einem mittelozeanischen Rücken gibt es Lavaseen, oft „Lava“!';
    expect(findTerms([text], german)).toEqual([
      [
        { text: 'An einem ' },
        { text: 'mittelozeanischen Rücken', entry: GLOSSARY[2] },
        { text: ' gibt es ' },
        { text: 'Lavaseen', entry: GLOSSARY[1] },
        { text: ', oft „' },
        { text: 'Lava', entry: GLOSSARY[0] },
        { text: '“!' },
      ],
    ]);
  });

  it('ignores terms inside other words, also next to hyphens and special letters', () => {
    expect(found(['Lavastrom Basaltlava Lava-Museum Vor-Lava ʻLavaä'])).toEqual([[]]);
  });

  it('prefers the longest form at the same place', () => {
    expect(found(['A lava lake is not lava.'], english)).toEqual([['lava-lake:lava lake', 'lava:lava']]);
  });

  it('marks only the first occurrence in the block, across its paragraphs', () => {
    expect(found(['Lava und Lava.', 'Lava im Lavasee.', 'Der Lavasee.'])).toEqual([['lava:Lava'], ['lava-lake:Lavasee'], []]);
  });

  it('leaves out terms that the section explains itself', () => {
    const within = { chapter: 'inside-the-earth', section: 'magma-and-lava' };
    expect(found(['Lava im Lavasee.'], german, within)).toEqual([['lava-lake:Lavasee']]);
    expect(found(['Lava'], german, { ...within, section: 'heat' })).toEqual([['lava:Lava']]);
  });

  it('accepts capitals in English only at the start of a sentence or in names', () => {
    expect(found(['Lava flows. Lava lakes glow, “Lava” too.'], english)).toEqual([['lava:Lava', 'lava-lake:Lava lakes']]);
    expect(found(['The Old Lava Trail, a Plinian eruption'], english)).toEqual([['plinian:Plinian eruption']]);
  });

  it('ignores names of places that begin with a term', () => {
    expect(found(['Der Lavasee de Oro und der Lava Cliff.'])).toEqual([[]]);
  });

  it('returns text without terms in one piece and nothing for empty paragraphs', () => {
    expect(findTerms(['Ein Berg.', ''], german)).toEqual([[{ text: 'Ein Berg.' }], []]);
  });
});
