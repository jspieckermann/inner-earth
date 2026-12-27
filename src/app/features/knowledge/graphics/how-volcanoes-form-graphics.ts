import type { ChapterGraphic } from '../knowledge-content';
import type { LabeledGraphicContent } from './labeled-graphic';

const FOLDER = 'images/knowledge/how-volcanoes-form';
const NOT_TO_SCALE = { de: 'Nicht maßstäblich: Höhen und Abstände sind stark verändert.', en: 'Not to scale: heights and distances are greatly altered.' };

/** Höhe von `plate-map` siehe `scripts/lib/plate-map.mjs`; dort steht auch der Ausschnitt der Karte. */
const PLATE_MAP: LabeledGraphicContent = {
  basePath: `${FOLDER}/plate-map`,
  height: 653,
  viewBox: [600, 245],
  title: {
    de: 'Weltkarte der tektonischen Platten: Die meisten Vulkane reihen sich entlang der Plattengrenzen auf, besonders dicht rund um den Pazifik. Nur wenige liegen mitten auf einer Platte',
    en: 'World map of the tectonic plates: most volcanoes line up along the plate boundaries, most densely around the Pacific. Only a few lie in the middle of a plate',
  },
  note: {
    de: 'Der Pazifik liegt hier in der Mitte. Gezeigt sind Vulkane, die in den letzten rund 12.000 Jahren ausgebrochen sind oder sein könnten. Am Meeresboden gibt es viel mehr Vulkane, als die Karte zeigt: Die meisten sind kaum erforscht.',
    en: 'The Pacific is in the middle here. Shown are volcanoes that have erupted, or may have erupted, in the last 12,000 years or so. There are many more volcanoes on the ocean floor than the map shows: most of them have hardly been explored.',
  },
  legend: [
    { symbol: 'line', text: { de: 'Plattengrenze', en: 'Plate boundary' } },
    { symbol: 'dot', text: { de: 'Vulkan', en: 'Volcano' } },
  ],
  markers: [
    { at: [383, 117], name: { de: 'Pazifische Platte', en: 'Pacific Plate' } },
    { at: [483, 50], name: { de: 'Nordamerikanische Platte', en: 'North American Plate' } },
    { at: [553, 142], name: { de: 'Südamerikanische Platte', en: 'South American Plate' } },
    { at: [200, 33], name: { de: 'Eurasische Platte', en: 'Eurasian Plate' } },
    { at: [75, 125], name: { de: 'Afrikanische Platte', en: 'African Plate' } },
    { at: [272, 167], name: { de: 'Australische Platte', en: 'Australian Plate' } },
    { at: [150, 228], name: { de: 'Antarktische Platte', en: 'Antarctic Plate' } },
  ],
};

const RIFT: LabeledGraphicContent = {
  basePath: `${FOLDER}/rift`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Schnitt durch den Meeresboden bei Island: Zwei Platten bewegen sich voneinander weg. Dazwischen steigt heißes Gestein auf, schmilzt zum Teil, und Magma tritt durch Spalten aus',
    en: 'Section through the ocean floor at Iceland: two plates move away from each other. Between them hot rock rises, partly melts, and magma comes out through fissures',
  },
  note: NOT_TO_SCALE,
  labels: [
    { x: 300, y: 62, text: { de: 'Island', en: 'Iceland' }, strong: true, anchor: 'middle' },
    { x: 75, y: 222, text: { de: 'Platte', en: 'Plate' }, strong: true, anchor: 'middle' },
    { x: 525, y: 222, text: { de: 'Platte', en: 'Plate' }, strong: true, anchor: 'middle' },
    { x: 430, y: 352, text: { de: 'Magma', en: 'Magma' }, pointer: { from: [440, 332], to: [318, 166] } },
    { x: 300, y: 400, text: { de: 'Heißes, festes Gestein steigt auf', en: 'Hot, solid rock rises' }, anchor: 'middle' },
  ],
  arrows: [
    { from: [120, 245], to: [30, 245] },
    { from: [480, 245], to: [570, 245] },
    { from: [300, 372], to: [300, 260] },
  ],
};

const SUBDUCTION: LabeledGraphicContent = {
  basePath: `${FOLDER}/subduction-section`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Schnitt durch eine Küste: Eine Meeresplatte taucht unter eine andere Platte ab. Aus ihr steigt Wasser in den Mantel darüber. Dort entsteht Magma und steigt zu einem Vulkan auf',
    en: 'Section through a coast: an oceanic plate sinks beneath another plate. Water rises from it into the mantle above. There magma forms and rises to a volcano',
  },
  note: NOT_TO_SCALE,
  labels: [
    { x: 14, y: 166, text: { de: 'Tiefseegraben', en: 'Ocean trench' }, pointer: { from: [154, 162], to: [224, 206] } },
    { x: 14, y: 236, text: { de: 'Meeresplatte', en: 'Oceanic plate' }, strong: true },
    { x: 590, y: 240, text: { de: 'Obere Platte', en: 'Upper plate' }, strong: true, anchor: 'end' },
    { x: 505, y: 336, text: { de: 'Magma', en: 'Magma' }, pointer: { from: [500, 328], to: [424, 300] } },
    { x: 14, y: 392, text: { de: 'Mantel, meist fest', en: 'Mantle, mostly solid' } },
    { x: 232, y: 352, text: { de: 'Wasser', en: 'Water' }, pointer: { from: [306, 344], to: [374, 316] } },
  ],
  arrows: [
    { from: [170, 228], to: [250, 236] },
    { from: [378, 316], to: [378, 280], water: true },
    { from: [408, 346], to: [408, 312], water: true },
    { from: [440, 380], to: [440, 346], water: true },
  ],
};

const HOTSPOT: LabeledGraphicContent = {
  basePath: `${FOLDER}/hotspot`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Vereinfachter Schnitt durch eine Inselkette wie Hawaii: Über dem Hotspot steht der jüngste, aktive Vulkan. Die Platte wandert nach links, darum werden die Vulkane in dieser Richtung immer älter und niedriger',
    en: 'Simplified section through an island chain like Hawaii: the youngest, active volcano stands above the hotspot. The plate moves to the left, so the volcanoes get older and lower in that direction',
  },
  note: NOT_TO_SCALE,
  labels: [
    { x: 592, y: 48, text: { de: 'Jüngster Vulkan', en: 'Youngest volcano' }, strong: true, anchor: 'end', pointer: { from: [520, 56], to: [466, 94] } },
    { x: 14, y: 100, text: { de: 'Ältester Vulkan', en: 'Oldest volcano' }, strong: true, pointer: { from: [76, 108], to: [76, 160] } },
    { x: 180, y: 244, text: { de: 'Die Platte wandert', en: 'The plate moves' } },
    { x: 520, y: 338, text: { de: 'Magma', en: 'Magma' }, pointer: { from: [516, 328], to: [464, 298] } },
    { x: 400, y: 388, text: { de: 'Heißes, festes Gestein steigt auf', en: 'Hot, solid rock rises' }, anchor: 'end' },
  ],
  arrows: [
    { from: [166, 237], to: [40, 237] },
    { from: [448, 412], to: [448, 340] },
  ],
};

/** Grafiken des Kapitels „Wie entsteht ein Vulkan?“. */
export const HOW_VOLCANOES_FORM_GRAPHICS = {
  'plate-map': PLATE_MAP,
  rift: RIFT,
  subduction: SUBDUCTION,
  hotspot: HOTSPOT,
} satisfies Partial<Record<ChapterGraphic, LabeledGraphicContent>>;
