import type { Localized } from '../../../core/volcanoes/volcano';
import type { PlateMap } from './volcano-detail-content';

type LuzonMain = 'pinatubo' | 'taal' | 'mayon';

/**
 * Mini-Karte Luzon, gemeinsam für Pinatubo, Taal und Mayon (gleicher Ausschnitt, gleiche Beschriftungen). Der Pfeil der
 * Plattenbewegung zeigt die Platte, die unter den Vulkan der Seite abtaucht: bei Pinatubo und Taal die Sunda-Platte am
 * Manilagraben (nach Osten), beim Mayon die Philippinische-See-Platte am Philippinengraben (nach Westen). Eigenes Modul,
 * damit keine Seite den Inhalt der anderen mitlädt.
 */
export function luzonMap(geo: PlateMap['geo'], main: LuzonMain, caption: Localized): PlateMap {
  const name = (de: string, en = de) => ({ de, en });
  const offset = (id: LuzonMain, own: [number, number], other: [number, number]) => (main === id ? own : other);
  const motionLabel = (x: number, y: number, anchor?: 'end') => ({
    x,
    y,
    text: { de: 'Plattenbewegung', en: 'Plate motion' },
    tone: 'plate' as const,
    small: true,
    ...(anchor && { anchor }),
  });
  return {
    geo,
    volcanoes: [
      { id: 'cagua', name: name('Cagua'), labelOffset: [10, 4] },
      {
        id: 'pinatubo',
        name: name('Pinatubo'),
        labelOffset: offset('pinatubo', [14, 6], [10, 4]),
        main: main === 'pinatubo',
      },
      { id: 'taal', name: name('Taal'), labelOffset: offset('taal', [14, 6], [10, 4]), main: main === 'taal' },
      {
        id: 'mayon',
        name: name('Mayon'),
        labelOffset: offset('mayon', [-14, -8], [-10, -6]),
        labelAnchor: 'end',
        main: main === 'mayon',
      },
      { id: 'bulusan', name: name('Bulusan'), labelOffset: [-10, 2], labelAnchor: 'end' },
    ],
    motion:
      main === 'mayon'
        ? { from: [636, 406], to: [604, 396], label: motionLabel(636, 424, 'end') }
        : { from: [36, 262], to: [80, 274], label: motionLabel(20, 300) },
    labels: [
      { x: 310, y: 130, text: { de: 'Luzon', en: 'Luzon' }, tone: 'land', anchor: 'middle' },
      {
        x: 20,
        y: 420,
        text: { de: 'Südchinesisches Meer', en: 'South China Sea' },
        tone: 'muted',
      },
      { x: 600, y: 150, text: { de: 'Philippinensee', en: 'Philippine Sea' }, tone: 'muted', anchor: 'end' },
      { x: 20, y: 30, text: { de: 'Sunda-Platte', en: 'Sunda Plate' }, tone: 'plate' },
      {
        x: 590,
        y: 30,
        text: { de: 'Philippinische-See-Platte', en: 'Philippine Sea Plate' },
        tone: 'plate',
        anchor: 'end',
      },
      { x: 150, y: 118, text: { de: 'Manilagraben', en: 'Manila Trench' }, tone: 'plate', anchor: 'end', small: true },
      {
        x: 630,
        y: 312,
        text: { de: 'Philippinengraben', en: 'Philippine Trench' },
        tone: 'plate',
        anchor: 'end',
        small: true,
      },
    ],
    caption,
  };
}
