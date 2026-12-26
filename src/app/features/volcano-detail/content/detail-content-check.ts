import { Localized, Volcano } from '../../../core/volcanoes/volcano';
import { ELEVATION_SOURCE_URL, SATELLITE_SOURCE_URL } from './common-sources';
import { DETAIL_SECTIONS, DetailSourceRole, VolcanoDetailContent } from './volcano-detail-content';

/** Höchstlänge der Kurzbeschreibung im Kopfbereich (Zeichen). */
export const SUMMARY_MAX_LENGTH = 160;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const REQUIRED_SOURCES: readonly { readonly role: DetailSourceRole; readonly name: string }[] = [
  { role: 'volcano-data', name: 'Vulkandaten' },
  { role: 'image', name: 'Kopfbild' },
  { role: 'map', name: 'Kartengrundlage' },
];

const REQUIRED_MAP_SOURCES: readonly { readonly url: string; readonly name: string }[] = [
  { url: ELEVATION_SOURCE_URL, name: 'Höhendaten der Mini-Karte' },
  { url: SATELLITE_SOURCE_URL, name: 'Satellitenfarben der Mini-Karte' },
];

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

const blank = (text: string) => text.trim().length === 0;

function textProblems(content: VolcanoDetailContent, volcano: Volcano): string[] {
  const texts = collectTexts(content);
  const problems: string[] = [];
  if (texts.some((t) => blank(t.de))) problems.push('Text ohne Deutsch');
  if (texts.some((t) => blank(t.en))) problems.push('Text ohne Englisch');
  const summary = volcano.summary;
  if (!summary || blank(summary.de) || blank(summary.en)) problems.push('Kurzbeschreibung fehlt');
  else if (summary.de.length > SUMMARY_MAX_LENGTH || summary.en.length > SUMMARY_MAX_LENGTH) {
    problems.push(`Kurzbeschreibung über ${SUMMARY_MAX_LENGTH} Zeichen`);
  }
  return problems;
}

function sectionProblems(content: VolcanoDetailContent): string[] {
  const filled: Readonly<Record<string, boolean>> = {
    entstehung: content.formation.paragraphs.length > 0,
    aufbau: content.structure.parts.length > 0,
    ausbruchsgeschichte: content.timeline.length > 0,
    'berühmter Ausbruch': content.famousEruption.paragraphs.length > 0,
    'Vulkan & Mensch': content.people.length > 0,
    heute: content.today.paragraphs.length > 0,
    besuchen: content.visit.length > 0,
  };
  const problems = Object.entries(filled)
    .filter(([, ok]) => !ok)
    .map(([name]) => `Abschnitt leer: ${name}`);
  if (content.essentials.length < 3 || content.essentials.length > 5) problems.push('Das Wichtigste: 3–5 Einträge');
  if (content.facts.length < 2 || content.facts.length > 3) problems.push('Wusstest du?: 2–3 Einträge');
  if (content.bridges.length < 2) problems.push('Wissens-Brücken: mindestens 2');
  const sectionIds = new Set<string>(DETAIL_SECTIONS.map((s) => s.id));
  if (content.bridges.some((b) => !sectionIds.has(b.section))) problems.push('Wissens-Brücke zu unbekanntem Abschnitt');
  return problems;
}

function dataProblems(content: VolcanoDetailContent, volcano: Volcano): string[] {
  const problems: string[] = [];
  const years = content.timeline.map((e) => e.from);
  if (years.some((year, i) => i > 0 && year < years[i - 1])) problems.push('Zeitleiste nicht zeitlich geordnet');
  const last = content.timeline.at(-1);
  const lastYear = last ? (last.to ?? last.from) : undefined;
  if (volcano.lastEruption.kind === 'year' && lastYear !== volcano.lastEruption.year) {
    problems.push('Zeitleiste endet nicht mit dem letzten Ausbruch');
  }
  const map = content.formation.map;
  if (map.volcanoes.some((v) => !map.geo.volcanoes[v.id])) problems.push('Mini-Karte: Vulkan ohne Geodaten');
  const main = map.volcanoes.filter((v) => v.main);
  if (main.length !== 1 || main[0].id !== content.id) problems.push('Mini-Karte: Hauptvulkan ist nicht dieser Vulkan');
  return problems;
}

function sourceProblems(content: VolcanoDetailContent): string[] {
  const problems: string[] = [];
  for (const source of content.sources) {
    const title = source.title.de;
    if (!source.url && source.role !== 'illustration') problems.push(`Quelle ohne Herkunft: ${title}`);
    if ((source.role === 'image' || source.role === 'map') && !source.license) problems.push(`Quelle ohne Lizenz: ${title}`);
  }
  for (const { role, name } of REQUIRED_SOURCES) {
    if (!content.sources.some((s) => s.role === role)) problems.push(`Quelle fehlt: ${name}`);
  }
  for (const { url, name } of REQUIRED_MAP_SOURCES) {
    if (!content.sources.some((s) => s.url === url)) problems.push(`Quelle fehlt: ${name}`);
  }
  return problems;
}

function dateProblems(content: VolcanoDetailContent, today: string): string[] {
  const problems: string[] = [];
  const dates: readonly [string, string][] = [
    ['zuletzt geprüft', content.lastChecked],
    ['Stand', content.today.asOf],
  ];
  for (const [name, date] of dates) {
    if (!ISO_DATE.test(date) || Number.isNaN(Date.parse(date))) problems.push(`Datum ungültig: ${name}`);
    else if (date > today) problems.push(`Datum in der Zukunft: ${name}`);
  }
  return problems;
}

/**
 * Prüft eine Detailseite gegen die Qualitätsregeln der Spec `detail-page-workshop` und liefert jeden Mangel einzeln
 * (leer = Seite darf erscheinen).
 * @param today Stichtag als ISO-Datum `JJJJ-MM-TT`; Daten danach gelten als „in der Zukunft“.
 */
export function detailContentProblems(content: VolcanoDetailContent, volcano: Volcano | undefined, today: string): string[] {
  if (!volcano) return ['unbekannter Vulkan'];
  return [
    ...textProblems(content, volcano),
    ...sectionProblems(content),
    ...dataProblems(content, volcano),
    ...sourceProblems(content),
    ...dateProblems(content, today),
  ];
}
