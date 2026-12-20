import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

/**
 * Mini-Karte Sundastraße und Java, gemeinsam für Krakatau und Merapi (gleicher Ausschnitt, gleiche Beschriftungen).
 * Eigenes Modul, damit keine Seite den Inhalt der anderen mitlädt.
 */
export function sundaJavaMap(geo: PlateMap['geo'], main: 'krakatau' | 'merapi', caption: Localized): PlateMap {
  const name = (de: string, en = de) => ({ de, en });
  return {
    geo,
    volcanoes: [
      {
        id: 'krakatau',
        name: name('Krakatau', 'Krakatoa'),
        labelOffset: main === 'krakatau' ? [-14, 22] : [-10, 18],
        labelAnchor: 'start',
        main: main === 'krakatau',
      },
      { id: 'gede-pangrango', name: name('Gede-Pangrango'), labelOffset: [-10, -10], labelAnchor: 'end' },
      { id: 'papandayan', name: name('Papandayan'), labelOffset: [-10, 18], labelAnchor: 'end' },
      { id: 'slamet', name: name('Slamet'), labelOffset: [0, -12] },
      {
        id: 'merapi',
        name: name('Merapi'),
        labelOffset: main === 'merapi' ? [-14, 24] : [-10, 18],
        labelAnchor: 'start',
        main: main === 'merapi',
      },
    ],
    motion: {
      from: [180, 462],
      to: [198, 418],
      label: {
        x: 208,
        y: 462,
        text: { de: 'Plattenbewegung', en: 'Plate motion' },
        tone: 'plate',
        small: true,
      },
    },
    labels: [
      { x: 20, y: 26, text: { de: 'Sumatra', en: 'Sumatra' }, tone: 'land' },
      { x: 360, y: 196, text: { de: 'Java', en: 'Java' }, tone: 'land', anchor: 'middle' },
      { x: 6, y: 98, text: { de: 'Sundastraße', en: 'Sunda Strait' }, tone: 'muted', small: true },
      { x: 330, y: 60, text: { de: 'Javasee', en: 'Java Sea' }, tone: 'muted' },
      { x: 330, y: 330, text: { de: 'Indischer Ozean', en: 'Indian Ocean' }, tone: 'muted' },
      { x: 300, y: 250, text: { de: 'Sundabogen', en: 'Sunda Arc' }, tone: 'arc' },
      { x: 590, y: 30, text: { de: 'Sunda-Platte', en: 'Sunda Plate' }, tone: 'plate', anchor: 'end' },
      { x: 20, y: 449, text: { de: 'Australische Platte', en: 'Australian Plate' }, tone: 'plate' },
    ],
    caption,
  };
}
