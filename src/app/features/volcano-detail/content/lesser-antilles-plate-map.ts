import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

/**
 * Mini-Karte Kleine Antillen, gemeinsam für Montagne Pelée und Soufrière Hills (gleicher Ausschnitt, gleiche
 * Beschriftungen). Eigenes Modul, damit keine Seite den Inhalt der anderen mitlädt.
 */
export function lesserAntillesMap(geo: PlateMap['geo'], main: 'pelee' | 'soufriere-hills', caption: Localized): PlateMap {
  const name = (de: string, en = de) => ({ de, en });
  return {
    geo,
    volcanoes: [
      {
        id: 'soufriere-hills',
        name: name('Soufrière Hills'),
        labelOffset: main === 'soufriere-hills' ? [-18, 6] : [-12, 5],
        labelAnchor: 'end',
        main: main === 'soufriere-hills',
      },
      { id: 'soufriere-guadeloupe', name: name('La Soufrière (Guadeloupe)'), labelOffset: [-12, 5], labelAnchor: 'end' },
      { id: 'plat-pays-morne', name: name('Morne Plat Pays (Dominica)'), labelOffset: [-12, 0], labelAnchor: 'end' },
      {
        id: 'pelee',
        name: name('Montagne Pelée', 'Mount Pelée'),
        labelOffset: main === 'pelee' ? [-18, 8] : [-12, 8],
        labelAnchor: 'end',
        main: main === 'pelee',
      },
      { id: 'qualibou', name: name('Qualibou (St. Lucia)'), labelOffset: [-12, 0], labelAnchor: 'end' },
      { id: 'soufriere-st-vincent', name: name('La Soufrière (St. Vincent)'), labelOffset: [-12, 8], labelAnchor: 'end' },
    ],
    motion: {
      from: [628, 200],
      to: [578, 200],
      label: { x: 628, y: 186, text: name('Plattenbewegung', 'Plate motion'), tone: 'plate', anchor: 'end', small: true },
    },
    labels: [
      { x: 20, y: 60, text: name('Karibik', 'Caribbean Sea'), tone: 'muted' },
      { x: 20, y: 340, text: name('Karibische Platte', 'Caribbean Plate'), tone: 'plate' },
      { x: 628, y: 110, text: name('Atlantik', 'Atlantic Ocean'), tone: 'muted', anchor: 'end' },
    ],
    caption,
  };
}
