import type { PlateMap } from './volcano-detail-content';

/**
 * Mini-Karte Hawaii, gemeinsam mit Kīlauea (gleicher Ausschnitt, gleiche Beschriftungen). Eigenes Modul, damit
 * keine Seite den Inhalt der anderen mitlädt.
 */
export function hawaiiMap(geo: PlateMap['geo'], main: 'mauna-loa' | 'kilauea'): PlateMap {
  const name = (id: string, de: string, en = de) => ({ id, name: { de, en } });
  return {
    geo,
    volcanoes: [
      { ...name('haleakala', 'Haleakalā'), labelOffset: [10, -8] },
      { ...name('mauna-kea', 'Mauna Kea'), labelOffset: [10, -8] },
      { ...name('hualalai', 'Hualālai'), labelOffset: [-10, -6], labelAnchor: 'end' },
      { ...name('mauna-loa', 'Mauna Loa'), labelOffset: [-12, 14], labelAnchor: 'end', main: main === 'mauna-loa' },
      { ...name('kilauea', 'Kīlauea'), labelOffset: [12, -6], main: main === 'kilauea' },
      { ...name('kamaehuakanaloa', 'Kamaʻehuakanaloa'), labelOffset: [-12, 16], labelAnchor: 'end' },
    ],
    motion: {
      from: [330, 420],
      to: [250, 364],
      label: {
        x: 340,
        y: 444,
        anchor: 'middle',
        text: { de: 'Platte driftet nach Nordwesten', en: 'Plate drifts north-west' },
        tone: 'plate',
        small: true,
      },
    },
    labels: [
      { x: 110, y: 92, text: { de: 'Kauaʻi', en: 'Kauaʻi' }, tone: 'land', anchor: 'middle' },
      { x: 110, y: 106, text: { de: '5,6–3,8 Mio. J.', en: '5.6–3.8 Myr' }, tone: 'muted', anchor: 'middle', small: true },
      { x: 262, y: 160, text: { de: 'Oʻahu', en: 'Oʻahu' }, tone: 'land', anchor: 'middle' },
      { x: 262, y: 174, text: { de: '3,4–2,2 Mio. J.', en: '3.4–2.2 Myr' }, tone: 'muted', anchor: 'middle', small: true },
      { x: 360, y: 138, text: { de: 'Molokaʻi', en: 'Molokaʻi' }, tone: 'land', anchor: 'middle' },
      { x: 360, y: 124, text: { de: '1,8–1,3 Mio. J.', en: '1.8–1.3 Myr' }, tone: 'muted', anchor: 'middle', small: true },
      { x: 400, y: 236, text: { de: 'Maui', en: 'Maui' }, tone: 'land', anchor: 'middle' },
      { x: 400, y: 250, text: { de: '1,3–0,8 Mio. J.', en: '1.3–0.8 Myr' }, tone: 'muted', anchor: 'middle', small: true },
      { x: 600, y: 270, text: { de: 'Hawaiʻi', en: 'Hawaiʻi' }, tone: 'land', anchor: 'middle' },
      { x: 600, y: 284, text: { de: '< 0,7 Mio. J.', en: '< 0.7 Myr' }, tone: 'muted', anchor: 'middle', small: true },
      { x: 576, y: 384, text: { de: 'Hotspot', en: 'Hotspot' }, tone: 'land' },
      { x: 170, y: 270, text: { de: 'Pazifische Platte', en: 'Pacific Plate' }, tone: 'plate', anchor: 'middle' },
    ],
    caption: {
      de: 'Hawaii liegt mitten auf der Pazifischen Platte; auf der Karte gibt es keine Plattengrenze, die nächste ist mehr als 3.200 km entfernt. Die Ringe zeigen ungefähr die Lage des Hotspots unter der Südostküste der Insel Hawaiʻi; er ist eher eine Fläche als ein Punkt. Die Platte driftet nach Nordwesten über ihn hinweg (Pfeil). Die gepunktete Linie ist seine Spur: Je weiter eine Insel im Nordwesten liegt, desto älter ist sie, von Hawaiʻi (jünger als 0,7 Millionen Jahre) bis Kauaʻi (5,6 bis 3,8 Millionen Jahre). Kamaʻehuakanaloa ist ein Vulkan unter Wasser vor der Südküste.',
      en: 'Hawaii lies in the middle of the Pacific Plate; there is no plate boundary on the map, the nearest is more than 3,200 km away. The rings show the approximate position of the hotspot beneath the south-east coast of the Island of Hawaiʻi; it is more an area than a point. The plate drifts north-west over it (arrow). The dotted line is its trail: the further north-west an island lies, the older it is, from Hawaiʻi (younger than 0.7 million years) to Kauaʻi (5.6 to 3.8 million years). Kamaʻehuakanaloa is an underwater volcano off the south coast.',
    },
  };
}
