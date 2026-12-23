import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

type EcuadorMain = 'cotopaxi' | 'chimborazo';

/**
 * Mini-Karte Anden Ecuadors, gemeinsam für Cotopaxi und Chimborazo (gleicher Ausschnitt, gleiche Beschriftungen).
 * Plattennamen wie im Plattenmodell PB2002: Nazca-Platte, Nordandenblock (dort eigene Platte „North Andes“) und
 * Südamerikanische Platte. Eigenes Modul, damit keine Seite den Inhalt der anderen mitlädt.
 */
export function ecuadorMap(geo: PlateMap['geo'], main: EcuadorMain, caption: Localized): PlateMap {
  const name = (de: string, en = de) => ({ de, en });
  return {
    geo,
    volcanoes: [
      { id: 'guagua-pichincha', name: name('Guagua Pichincha'), labelOffset: [10, 4] },
      { id: 'iliniza', name: name('Iliniza'), labelOffset: [-10, 0], labelAnchor: 'end' },
      { id: 'antisana', name: name('Antisana'), labelOffset: [-4, -10], labelAnchor: 'end' },
      {
        id: 'cotopaxi',
        name: name('Cotopaxi'),
        labelOffset: main === 'cotopaxi' ? [16, 10] : [12, 8],
        main: main === 'cotopaxi',
      },
      { id: 'quilotoa', name: name('Quilotoa'), labelOffset: [-10, 8], labelAnchor: 'end' },
      {
        id: 'chimborazo',
        name: name('Chimborazo'),
        labelOffset: main === 'chimborazo' ? [-16, 6] : [-10, 4],
        labelAnchor: 'end',
        main: main === 'chimborazo',
      },
      { id: 'tungurahua', name: name('Tungurahua'), labelOffset: [10, 4] },
      { id: 'sangay', name: name('Sangay'), labelOffset: [10, 4] },
    ],
    motion: {
      from: [22, 262],
      to: [68, 256],
      label: { x: 14, y: 288, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
    },
    labels: [
      { x: 330, y: 150, text: { de: 'Ecuador', en: 'Ecuador' }, tone: 'land', anchor: 'middle' },
      { x: 20, y: 420, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
      { x: 20, y: 30, text: { de: 'Nazca-Platte', en: 'Nazca Plate' }, tone: 'plate' },
      { x: 320, y: 30, text: { de: 'Nordandenblock', en: 'North Andean Block' }, tone: 'plate' },
      {
        x: 620,
        y: 449,
        text: { de: 'Südamerikanische Platte', en: 'South American Plate' },
        tone: 'plate',
        anchor: 'end',
      },
      {
        x: 460,
        y: 250,
        text: { de: 'Vulkanbogen der Nordanden', en: 'Northern Andean Volcanic Arc' },
        tone: 'arc',
        anchor: 'end',
        small: true,
      },
    ],
    caption,
  };
}
