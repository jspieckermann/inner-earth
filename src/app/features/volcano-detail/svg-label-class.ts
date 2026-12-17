import { SvgLabel } from './content/volcano-detail-content';

/**
 * Schriftfarbe einer Beschriftung in Illustrationen. Alle Töne erfüllen ≥ 4,5:1 auf dem Meer der Mini-Karte
 * (#0a2035–#103250) und dem Himmel bzw. Gestein des Querschnitts; Beschriftungen über Land haben zusätzlich einen Rand
 * in Meeresfarbe.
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
