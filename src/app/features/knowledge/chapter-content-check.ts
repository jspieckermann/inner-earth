import type { Localized } from '../../core/volcanoes/volcano';
import { hasDetailPage } from '../../core/volcanoes/detail-pages';
import type { KnowledgeChapterContent } from './knowledge-content';

/** Höchstlänge des Grundtexts je Sprache: 5 Minuten bei rund 180 Wörtern pro Minute. */
export const MAX_WORDS = 900;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Sammelt alle zweisprachigen Texte, egal wie tief sie liegen. */
function collectTexts(value: unknown): Localized[] {
  if (!value || typeof value !== 'object') return [];
  const record = value as Record<string, unknown>;
  if (typeof record['de'] === 'string' && typeof record['en'] === 'string') return [record as unknown as Localized];
  return Object.values(record).flatMap(collectTexts);
}

function countWords(texts: readonly Localized[], language: keyof Localized): number {
  return texts.reduce((sum, text) => sum + text[language].split(/\s+/).filter(Boolean).length, 0);
}

function textProblems(content: KnowledgeChapterContent): string[] {
  const problems: string[] = [];
  const texts = collectTexts(content);
  if (texts.some((t) => !t.de.trim())) problems.push('Text ohne Deutsch');
  if (texts.some((t) => !t.en.trim())) problems.push('Text ohne Englisch');
  // Grundtext: alles außer den Vertiefungen und Quellen.
  const basic = collectTexts([
    content.lead,
    content.keyPoints,
    content.sections.map(({ heading, intro, after }) => ({ heading, intro, after })),
    content.examples,
  ]);
  if (Math.max(countWords(basic, 'de'), countWords(basic, 'en')) > MAX_WORDS) problems.push(`Grundtext über ${MAX_WORDS} Wörter`);
  return problems;
}

function structureProblems(content: KnowledgeChapterContent): string[] {
  const problems: string[] = [];
  if (content.keyPoints.length < 3 || content.keyPoints.length > 5) problems.push('Das Wichtigste: 3–5 Einträge');
  if (!content.sections.length) problems.push('Kapitel ohne Abschnitte');
  for (const { id, intro, graphic, curious } of content.sections) {
    if (!intro.length) problems.push(`Abschnitt ohne Erklärung: ${id}`);
    if (!graphic) problems.push(`Abschnitt ohne Grafik: ${id}`);
    if (!curious.length) problems.push(`Abschnitt ohne Vertiefung: ${id}`);
  }
  if (content.examples.length < 2) problems.push('Beispielvulkane: mindestens 2');
  for (const { volcanoId } of content.examples) {
    if (!hasDetailPage(volcanoId)) problems.push(`Beispielvulkan ohne Detailseite: ${volcanoId}`);
  }
  return problems;
}

function sourceProblems(content: KnowledgeChapterContent, today: string): string[] {
  const problems: string[] = [];
  if (content.sources.filter((s) => !s.role && s.url).length < 2) problems.push('Fachquellen mit Link: mindestens 2');
  if (!content.sources.some((s) => s.role === 'image')) problems.push('Quelle fehlt: Kopfbild');
  for (const source of content.sources) {
    if (!source.url && source.role !== 'illustration') problems.push(`Quelle ohne Link: ${source.title.de}`);
    if (source.role === 'image' && !source.license) problems.push(`Quelle ohne Lizenz: ${source.title.de}`);
  }
  if (!ISO_DATE.test(content.lastChecked) || content.lastChecked > today) problems.push('Datum „zuletzt geprüft“ ungültig');
  return problems;
}

/**
 * Prüft ein Kapitel gegen die Regeln der Spec `volcano-knowledge` und liefert jeden Mangel einzeln (leer = fertig).
 * @param today Stichtag als ISO-Datum `JJJJ-MM-TT`; ein späteres Prüfdatum gilt als ungültig.
 */
export function chapterContentProblems(content: KnowledgeChapterContent, today: string): string[] {
  return [...textProblems(content), ...structureProblems(content), ...sourceProblems(content, today)];
}
