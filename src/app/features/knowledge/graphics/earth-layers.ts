import type { Localized } from '../../../core/volcanoes/volcano';
import type { IllustrationPart } from '../../../shared/part-picker';

/** Schale der Erde mit gerundeten Richtwerten; die Radien gelten für das Schnittbild. */
export interface EarthLayer extends IllustrationPart {
  readonly id: 'crust' | 'mantle' | 'outer-core' | 'inner-core';
  readonly depth: Localized;
  readonly temperature: Localized;
  readonly state: Localized;
  readonly outerRadius: number;
  readonly innerRadius: number;
  /** Position der Nummer im Bild. */
  readonly marker: readonly [number, number];
}

/** Erdmittelpunkt im `viewBox` (600 × 440). */
export const EARTH_CENTER = { x: 240, y: 220 } as const;

/**
 * Breite der beiden Schnittflächen im Verhältnis zum Radius: Sie stehen 65° rechts und 35° links der Blickrichtung,
 * Kreise erscheinen darauf als halbe Ellipsen. Gleiche Werte wie `AR`/`AL` in `scripts/lib/knowledge-scenes.mjs`.
 */
export const WEDGE = {
  right: Math.sin((65 * Math.PI) / 180),
  left: Math.sin((35 * Math.PI) / 180),
} as const;

/** Radius der gezeichneten Erde; er entspricht rund 6.370 km. */
export const EARTH_RADIUS = 200;

/**
 * Von außen nach innen. Mantel und Kern sind im Radius maßstäblich (Kerngrenze 3.470 km → 109, innerer Kern
 * 1.220 km → 38); die Kruste ist mit 12 statt rund 1 stark überhöht.
 */
export const EARTH_LAYERS: readonly EarthLayer[] = [
  {
    id: 'crust',
    label: { de: 'Kruste', en: 'Crust' },
    text: {
      de: 'Auf ihr leben wir. Unter den Ozeanen ist sie dünn, unter den Kontinenten deutlich dicker.',
      en: 'This is where we live. It is thin beneath the oceans and much thicker beneath the continents.',
    },
    depth: {
      de: 'unter Ozeanen etwa 5–10 km dick, unter Kontinenten meist 30–50 km',
      en: 'about 5–10 km thick beneath oceans, mostly 30–50 km beneath continents',
    },
    temperature: {
      de: 'oben kühl, unten einige Hundert °C',
      en: 'cool at the top, several hundred °C at the bottom',
    },
    state: { de: 'fest', en: 'solid' },
    outerRadius: EARTH_RADIUS,
    innerRadius: 188,
    marker: [446, 60],
  },
  {
    id: 'mantle',
    label: { de: 'Mantel', en: 'Mantle' },
    text: {
      de: 'Die dickste Schale. Ihr Gestein ist fast überall fest, kriecht aber extrem langsam, wenige Zentimeter im Jahr.',
      en: 'The thickest layer. Its rock is solid almost everywhere, but it creeps extremely slowly, a few centimetres a year.',
    },
    depth: { de: 'bis in etwa 2.900 km Tiefe', en: 'down to a depth of about 2,900 km' },
    temperature: {
      de: 'nach unten zunehmend, bis über 3.000 °C',
      en: 'rising with depth to more than 3,000 °C',
    },
    state: { de: 'überwiegend fest', en: 'mostly solid' },
    outerRadius: 188,
    innerRadius: 109,
    marker: [374, 220],
  },
  {
    id: 'outer-core',
    label: { de: 'Äußerer Kern', en: 'Outer core' },
    text: {
      de: 'Flüssiges Metall, vor allem Eisen. Seine Strömungen erzeugen das Magnetfeld der Erde.',
      en: 'Liquid metal, mostly iron. Its currents generate the Earth’s magnetic field.',
    },
    depth: { de: 'in etwa 2.900 bis 5.150 km Tiefe', en: 'at a depth of about 2,900 to 5,150 km' },
    temperature: { de: 'etwa 4.000 bis 5.000 °C', en: 'about 4,000 to 5,000 °C' },
    state: { de: 'flüssig', en: 'liquid' },
    outerRadius: 109,
    innerRadius: 38,
    marker: [310, 220],
  },
  {
    id: 'inner-core',
    label: { de: 'Innerer Kern', en: 'Inner core' },
    text: {
      de: 'Eine Kugel aus Metall. Sie ist trotz der Hitze fest, weil der Druck so hoch ist.',
      en: 'A ball of metal. Despite the heat it is solid, because the pressure is so high.',
    },
    depth: {
      de: 'ab etwa 5.150 km Tiefe bis zum Erdmittelpunkt in rund 6.370 km',
      en: 'from a depth of about 5,150 km to the Earth’s centre at about 6,370 km',
    },
    temperature: { de: 'etwa 5.000 bis 6.000 °C', en: 'about 5,000 to 6,000 °C' },
    state: { de: 'fest', en: 'solid' },
    outerRadius: 38,
    innerRadius: 0,
    marker: [240, 220],
  },
];

/** Punkt auf der rechten Schnittfläche; `angle` in Grad über der Waagrechten. */
export function pointOnCut(radius: number, angle: number): readonly [number, number] {
  const a = (angle * Math.PI) / 180;
  return [
    EARTH_CENTER.x + WEDGE.right * radius * Math.cos(a),
    EARTH_CENTER.y - radius * Math.sin(a),
  ];
}
