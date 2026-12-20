import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

/**
 * Mini-Karte Bali bis Sumbawa, gemeinsam für Agung und Tambora (gleicher Ausschnitt, gleiche Beschriftungen). Eigenes
 * Modul, damit keine Seite den Inhalt der anderen mitlädt.
 */
export function baliSumbawaMap(geo: PlateMap['geo'], main: 'agung' | 'tambora', caption: Localized): PlateMap {
  const name = (de: string, en = de) => ({ de, en });
  return {
    geo,
    volcanoes: [
      { id: 'batur', name: name('Batur'), labelOffset: [-10, -8], labelAnchor: 'end' },
      {
        id: 'agung',
        name: name('Agung', 'Mount Agung'),
        labelOffset: main === 'agung' ? [14, 22] : [10, 18],
        main: main === 'agung',
      },
      { id: 'rinjani', name: name('Rinjani'), labelOffset: [10, 18] },
      {
        id: 'tambora',
        name: name('Tambora'),
        labelOffset: main === 'tambora' ? [14, 24] : [10, 18],
        main: main === 'tambora',
      },
      { id: 'sangeang-api', name: name('Sangeang Api'), labelOffset: [-10, -10], labelAnchor: 'end' },
    ],
    motion: {
      from: [470, 476],
      to: [475, 458],
      label: {
        x: 486,
        y: 474,
        text: { de: 'Plattenbewegung', en: 'Plate motion' },
        tone: 'plate',
        small: true,
      },
    },
    labels: [
      { x: 70, y: 80, text: { de: 'Bali', en: 'Bali' }, tone: 'land', anchor: 'middle' },
      { x: 250, y: 150, text: { de: 'Lombok', en: 'Lombok' }, tone: 'land', anchor: 'middle' },
      { x: 420, y: 150, text: { de: 'Sumbawa', en: 'Sumbawa' }, tone: 'land', anchor: 'middle' },
      { x: 320, y: 26, text: { de: 'Balisee', en: 'Bali Sea' }, tone: 'muted' },
      { x: 330, y: 300, text: { de: 'Indischer Ozean', en: 'Indian Ocean' }, tone: 'muted' },
      { x: 300, y: 200, text: { de: 'Sundabogen', en: 'Sunda Arc' }, tone: 'arc' },
      { x: 590, y: 26, text: { de: 'Sunda-Platte', en: 'Sunda Plate' }, tone: 'plate', anchor: 'end' },
      { x: 220, y: 474, text: { de: 'Australische Platte', en: 'Australian Plate' }, tone: 'plate' },
    ],
    caption,
  };
}
