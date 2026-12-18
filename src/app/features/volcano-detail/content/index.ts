import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Fertige Detailseiten: Kennung → Inhalt, jeweils als eigener Lazy-Chunk. Ein Vulkan hat genau dann eine fertige
 * Detailseite, wenn er hier eingetragen ist; alle anderen zeigen den Platzhalter.
 */
export const DETAIL_CONTENT: Readonly<Record<string, () => Promise<VolcanoDetailContent>>> = {
  santorini: () => import('./santorini').then((m) => m.SANTORINI),
  vesuvius: () => import('./vesuvius').then((m) => m.VESUVIUS),
  'campi-flegrei': () => import('./campi-flegrei').then((m) => m.CAMPI_FLEGREI),
  etna: () => import('./etna').then((m) => m.ETNA),
  stromboli: () => import('./stromboli').then((m) => m.STROMBOLI),
};

export function hasDetailContent(id: string): boolean {
  return Object.hasOwn(DETAIL_CONTENT, id);
}
