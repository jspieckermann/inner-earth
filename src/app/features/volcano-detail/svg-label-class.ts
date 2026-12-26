import { SvgLabel } from './content/volcano-detail-content';

/**
 * Schriftfarbe einer Beschriftung in Illustrationen. Alle Texte haben einen dunklen Rand (Karte #0b2236, Querschnitt
 * #12110f), gegen den jeder Ton ≥ 4,5:1 erreicht; so sind sie auf jedem Relief und Gestein lesbar.
 */
export const LABEL_FILL: Record<NonNullable<SvgLabel['tone']>, string> = {
  land: '#f2ede6',
  plate: '#ffd2b3',
  volcano: '#f2ede6',
  arc: '#ffb380',
  muted: '#d9d1c6',
};

export function labelFill(label: SvgLabel): string {
  return LABEL_FILL[label.tone ?? 'land'];
}

export function labelWeight(label: SvgLabel): number {
  return label.tone === 'volcano' || label.tone === 'land' || label.tone === 'plate' ? 600 : 400;
}

export function labelSize(label: SvgLabel): number {
  if (label.small) return 12;
  return label.tone === 'plate' ? 12 : label.tone === 'muted' ? 13 : 14;
}

/** Plattennamen in gesperrten Großbuchstaben, wie in Atlanten. */
export function labelSpacing(label: SvgLabel): number | null {
  return label.tone === 'plate' && !label.small ? 2.4 : null;
}

export function labelTransform(label: SvgLabel): string | null {
  return label.tone === 'plate' && !label.small ? 'uppercase' : null;
}
