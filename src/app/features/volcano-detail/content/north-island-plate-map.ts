import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

/**
 * Mini-Karte Nordinsel Neuseelands, gemeinsam für Taupō und Ruapehu (gleicher Ausschnitt, gleiche Beschriftungen).
 * Eigenes Modul, damit keine Seite den Inhalt der anderen mitlädt.
 */
export function northIslandMap(geo: PlateMap['geo'], main: 'taupo' | 'ruapehu', caption: Localized): PlateMap {
  const name = (de: string, en = de) => ({ de, en });
  return {
    geo,
    volcanoes: [
      { id: 'taranaki', name: name('Taranaki'), labelOffset: [0, 24] },
      { id: 'ruapehu', name: name('Ruapehu'), labelOffset: [-14, 20], labelAnchor: 'end', main: main === 'ruapehu' },
      { id: 'taupo', name: name('Taupō'), labelOffset: [-16, 0], labelAnchor: 'end', main: main === 'taupo' },
      { id: 'okataina', name: name('Ōkataina'), labelOffset: [12, 12] },
      { id: 'whakaari-white-island', name: name('Whakaari/White Island'), labelOffset: [12, 0] },
    ],
    motion: {
      from: [628, 416],
      to: [576, 422],
      label: { x: 632, y: 442, text: name('Plattenbewegung', 'Plate motion'), tone: 'plate', anchor: 'end', small: true },
    },
    labels: [
      { x: 400, y: 250, text: name('Nordinsel', 'North Island'), tone: 'land', anchor: 'middle' },
      { x: 20, y: 420, text: name('Australische Platte', 'Australian Plate'), tone: 'plate' },
      { x: 632, y: 468, text: name('Pazifische Platte', 'Pacific Plate'), tone: 'plate', anchor: 'end', small: true },
    ],
    caption,
  };
}
