import type { Language } from '../i18n/i18n.service';
import type { ArticleSection, GlossaryEntry } from './glossary-entry';

/** Stück eines Absatzes: reiner Text oder ein Begriff, so geschrieben wie im Text. */
export interface TextPart {
  readonly text: string;
  readonly entry?: GlossaryEntry;
}

/** Vorbereitete Suche nach allen Begriffen einer Sprache. */
export interface TermIndex {
  readonly pattern: RegExp;
  readonly entries: ReadonlyMap<string, GlossaryEntry>;
}

/** Buchstaben, Ziffern und Bindestrich gehören zum Wort: Weder „Lavastrom“ noch „Lava-Museum“ enthält den Begriff „Lava“. */
const WORD = String.raw`[\p{L}\p{M}\p{N}\-]`;

/** Eigennamen, die mit einem Begriff beginnen: Caldera de Taburiente, Obsidian Cliff. */
const NAME_CONTINUES = String.raw`\s(?:de\s\p{Lu}|Cliff)`;

/** Satzanfang: Nur dort steht ein englischer Begriff groß; sonst gehört er zu einem Eigennamen wie „Upper Geyser Basin“. */
const SENTENCE_START = String.raw`(?<=^[“(]?|[.!?:…]\s[“(]?)`;

const escapeForPattern = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const uncapitalize = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export function buildTermIndex(glossary: readonly GlossaryEntry[], language: Language): TermIndex {
  const entries = new Map<string, GlossaryEntry>();
  /** Formen, die nur am Satzanfang gelten. */
  const atStart = new Set<string>();
  for (const entry of glossary) {
    if (language === 'de') {
      for (const form of [entry.name.de, ...entry.forms.de]) entries.set(form, entry);
      continue;
    }
    const forms = [uncapitalize(entry.name.en), ...entry.forms.en];
    for (const form of forms) entries.set(form, entry);
    for (const form of forms.map(capitalize)) {
      if (forms.includes(form)) continue;
      entries.set(form, entry);
      atStart.add(form);
    }
  }
  // Die längste Form zuerst: Sie gewinnt, wenn mehrere an derselben Stelle beginnen.
  const forms = [...entries.keys()]
    .sort((a, b) => b.length - a.length)
    .map((form) => (atStart.has(form) ? SENTENCE_START : '') + escapeForPattern(form));
  return { pattern: new RegExp(`(?<!${WORD})(?:${forms.join('|')})(?!${WORD}|${NAME_CONTINUES})`, 'gu'), entries };
}

/**
 * Zerlegt die Absätze eines Textblocks in Text und Begriffe. Jeder Begriff ist nur beim ersten Vorkommen im Block
 * gekennzeichnet; Begriffe, die der Abschnitt `within` selbst erklärt, gar nicht. Aneinandergehängt ergeben die Stücke
 * wieder den unveränderten Text.
 */
export function findTerms(paragraphs: readonly string[], index: TermIndex, within?: ArticleSection): TextPart[][] {
  const seen = new Set<GlossaryEntry>();
  return paragraphs.map((paragraph) => {
    const parts: TextPart[] = [];
    let end = 0;
    for (const match of paragraph.matchAll(index.pattern)) {
      const entry = index.entries.get(match[0]);
      if (!entry || seen.has(entry) || isExplainedIn(entry, within)) continue;
      seen.add(entry);
      if (match.index > end) parts.push({ text: paragraph.slice(end, match.index) });
      parts.push({ text: match[0], entry });
      end = match.index + match[0].length;
    }
    if (end < paragraph.length) parts.push({ text: paragraph.slice(end) });
    return parts;
  });
}

function isExplainedIn({ article }: GlossaryEntry, within: ArticleSection | undefined): boolean {
  return !!article && article.chapter === within?.chapter && article.section === within.section;
}
