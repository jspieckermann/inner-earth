import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Fertige Detailseiten: Kennung → Inhalt, jeweils als eigener Lazy-Chunk. Ein Vulkan hat genau dann eine fertige
 * Detailseite, wenn er hier eingetragen ist; alle anderen zeigen den Platzhalter.
 */
export const DETAIL_CONTENT: Readonly<Record<string, () => Promise<VolcanoDetailContent>>> = {
  santorini: () => import('./santorini').then((m) => m.SANTORINI),
};

export function hasDetailContent(id: string): boolean {
  return Object.hasOwn(DETAIL_CONTENT, id);
}
