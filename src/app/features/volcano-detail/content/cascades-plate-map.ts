import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

/**
 * Mini-Karte Kaskaden, gemeinsam für Mount St. Helens und Mount Rainier (gleicher Ausschnitt, gleiche Beschriftungen).
 * Eigenes Modul, damit keine Seite den Inhalt der anderen mitlädt. Der Hauptvulkan trägt im erzeugten Kartenmodul die
 * Kennung seiner Seite; Mount St. Helens heißt sonst `st-helens` wie im Kartenskript.
 */
export function cascadesMap(geo: PlateMap['geo'], main: 'mount-st-helens' | 'rainier', caption: Localized): PlateMap {
  const name = (de: string) => ({ de, en: de });
  return {
    geo,
    volcanoes: [
      { id: 'baker', name: name('Mount Baker'), labelOffset: [10, 4] },
      { id: 'glacier-peak', name: name('Glacier Peak'), labelOffset: [10, 4] },
      main === 'rainier'
        ? { id: 'rainier', name: name('Mount Rainier'), main: true, labelOffset: [18, 6] }
        : { id: 'rainier', name: name('Mount Rainier'), labelOffset: [10, 4] },
      main === 'mount-st-helens'
        ? {
            id: 'mount-st-helens',
            name: name('Mount St. Helens'),
            main: true,
            labelOffset: [-18, 5],
            labelAnchor: 'end',
          }
        : { id: 'st-helens', name: name('Mount St. Helens'), labelOffset: [-10, 4], labelAnchor: 'end' },
      { id: 'adams', name: name('Mount Adams'), labelOffset: [10, 4] },
      { id: 'hood', name: name('Mount Hood'), labelOffset: [10, 4] },
    ],
    motion: {
      from: [40, 420],
      to: [82, 396],
      label: { x: 20, y: 384, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
    },
    labels: [
      { x: 560, y: 250, text: { de: 'Washington', en: 'Washington' }, tone: 'land', anchor: 'middle' },
      { x: 560, y: 455, text: { de: 'Oregon', en: 'Oregon' }, tone: 'land', anchor: 'middle' },
      { x: 452, y: 222, text: { de: 'Kaskaden', en: 'Cascades' }, tone: 'arc' },
      { x: 150, y: 380, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
      {
        x: 590,
        y: 40,
        text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
        tone: 'plate',
        anchor: 'end',
      },
      { x: 6, y: 446, text: { de: 'Juan-de-Fuca-Platte', en: 'Juan de Fuca Plate' }, tone: 'plate' },
    ],
    caption,
  };
}
