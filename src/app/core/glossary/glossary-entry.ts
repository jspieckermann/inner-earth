import type { Localized } from '../volcanoes/volcano';

/** Abschnitt eines Kapitels: `/knowledge/<chapter>#<section>`. */
export interface ArticleSection {
  readonly chapter: string;
  readonly section: string;
}

/** Fachbegriff mit einer Erklärung in genau einem Satz. */
export interface GlossaryEntry {
  /** Sprachunabhängige Kennung, zugleich Sprungziel `/knowledge/glossary#<id>`. */
  readonly id: string;
  readonly name: Localized;
  readonly text: Localized;
  /**
   * Weitere Schreib- und Beugungsformen, je Sprache genau so, wie sie mitten im Satz stehen. Der deutsche Name gilt
   * ebenso, der englische klein geschrieben; Namen wie „Plinian eruption“ stehen deshalb hier noch einmal.
   */
  readonly forms: { readonly de: readonly string[]; readonly en: readonly string[] };
  /** Kapitelabschnitt, der den Begriff ausführlich erklärt. */
  readonly article?: ArticleSection;
}
