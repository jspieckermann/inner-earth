import type { GraphicMarker, LabeledGraphicContent } from './labeled-graphic';

const FOLDER = 'images/knowledge/volcanoes-and-us';

const SOILS: LabeledGraphicContent = {
  basePath: `${FOLDER}/soils`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Drei Schnitte durch den Boden an einem Vulkan: links kahle, frische Asche, in der Mitte erste Pflanzen auf einer dünnen Bodenschicht, rechts Weinreben, deren Wurzeln tief in dunklen, fruchtbaren Boden reichen',
    en: 'Three sections through the ground at a volcano: on the left bare, fresh ash, in the middle the first plants on a thin layer of soil, on the right grapevines whose roots reach deep into dark, fertile soil',
  },
  note: {
    de: 'Nicht maßstäblich. Wie schnell fruchtbarer Boden entsteht, hängt vor allem von Klima und Gestein ab: Es kann Jahrzehnte bis Jahrtausende dauern.',
    en: 'Not to scale. How fast fertile soil forms depends above all on climate and rock: it can take decades to thousands of years.',
  },
  labels: [
    {
      x: 100,
      y: 40,
      text: { de: 'Frische Asche', en: 'Fresh ash' },
      strong: true,
      anchor: 'middle',
    },
    {
      x: 300,
      y: 40,
      text: { de: 'Erste Pflanzen', en: 'First plants' },
      strong: true,
      anchor: 'middle',
    },
    {
      x: 500,
      y: 40,
      text: { de: 'Fruchtbares Land', en: 'Fertile land' },
      strong: true,
      anchor: 'middle',
    },
    { x: 100, y: 262, text: { de: 'Asche', en: 'Ash' }, anchor: 'middle' },
    { x: 300, y: 262, text: { de: 'Asche', en: 'Ash' }, anchor: 'middle' },
    { x: 500, y: 302, text: { de: 'tiefer Boden', en: 'deep soil' }, anchor: 'middle' },
    {
      x: 300,
      y: 380,
      text: { de: 'Älteres Vulkangestein', en: 'Older volcanic rock' },
      anchor: 'middle',
    },
  ],
};

const GEOTHERMAL: LabeledGraphicContent = {
  basePath: `${FOLDER}/geothermal`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Schnitt durch ein Erdwärmekraftwerk: Kaltes Wasser fließt durch ein Rohr in die Tiefe, erhitzt sich in den Rissen des heißen Gesteins und steigt durch ein zweites Rohr als heißes Wasser und Dampf zum Kraftwerk auf',
    en: 'Section through a geothermal power station: cold water flows down a pipe, heats up in the cracks of the hot rock and rises through a second pipe to the power station as hot water and steam',
  },
  note: {
    de: 'Nicht maßstäblich: Die Bohrungen reichen oft ein bis drei Kilometer tief.',
    en: 'Not to scale: the wells often reach one to three kilometres down.',
  },
  labels: [
    {
      x: 286,
      y: 62,
      text: { de: 'Kraftwerk', en: 'Power station' },
      strong: true,
      anchor: 'middle',
    },
    { x: 166, y: 218, text: { de: 'Kaltes Wasser', en: 'Cold water' } },
    { x: 454, y: 218, text: { de: 'Heißes Wasser', en: 'Hot water' }, anchor: 'end' },
    {
      x: 300,
      y: 366,
      text: { de: 'Risse im heißen Gestein', en: 'Cracks in the hot rock' },
      anchor: 'middle',
    },
    {
      x: 300,
      y: 412,
      text: { de: 'Hitze aus der Tiefe', en: 'Heat from the depths' },
      strong: true,
      anchor: 'middle',
    },
  ],
  arrows: [
    { from: [124, 180], to: [124, 250], water: true },
    { from: [498, 250], to: [498, 180] },
  ],
};

const CLIMATE: LabeledGraphicContent = {
  basePath: `${FOLDER}/climate`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Ein großer Ausbruch bläst Schwefelgas bis in die Stratosphäre. Dort bildet es einen hellen Schleier aus winzigen Tröpfchen, der einen Teil des Sonnenlichts zurück ins All wirft. Weniger Licht erreicht den Boden',
    en: 'A large eruption blasts sulphur gas up into the stratosphere. There it forms a pale veil of tiny droplets that throws part of the sunlight back into space. Less light reaches the ground',
  },
  note: {
    de: 'Nicht maßstäblich: Der Schleier liegt meist in rund 15 bis 30 Kilometern Höhe.',
    en: 'Not to scale: the veil usually lies about 15 to 30 kilometres up.',
  },
  dashedLine: 'M0 212H600',
  labels: [
    { x: 92, y: 40, text: { de: 'Sonnenlicht', en: 'Sunlight' } },
    { x: 262, y: 82, text: { de: 'Ein Teil prallt zurück', en: 'Some bounces back' } },
    {
      x: 590,
      y: 122,
      text: { de: 'Schwefeltröpfchen', en: 'Sulphur droplets' },
      strong: true,
      anchor: 'end',
      pointer: { from: [560, 128], to: [560, 150] },
    },
    { x: 14, y: 204, text: { de: 'Stratosphäre', en: 'Stratosphere' } },
    {
      x: 590,
      y: 256,
      text: { de: 'Schwefelgas', en: 'Sulphur gas' },
      anchor: 'end',
      pointer: { from: [468, 249], to: [440, 240] },
    },
    {
      x: 210,
      y: 296,
      text: { de: 'Weniger Licht am Boden', en: 'Less light at ground level' },
      anchor: 'middle',
    },
  ],
  arrows: [
    { from: [84, 72], to: [164, 138] },
    { from: [182, 136], to: [250, 62] },
    { from: [186, 176], to: [232, 262] },
  ],
};

/** Lage eines Orts auf der Weltkarte; Ausschnitt wie in `scripts/lib/plate-map.mjs`, ein Test dort vergleicht beide. */
function onWorldMap([lon, lat]: readonly [number, number]): GraphicMarker['at'] {
  const unitsPerDegree = 600 / 360;
  return [Math.round(((lon + 30 + 360) % 360) * unitsPerDegree), Math.round((75 - lat) * unitsPerDegree)];
}

const MYTHS_MAP: LabeledGraphicContent = {
  basePath: `${FOLDER}/myths-map`,
  height: 653,
  viewBox: [600, 245],
  title: {
    de: 'Weltkarte mit vier Vulkanen, von denen Menschen seit Langem erzählen: Kīlauea auf Hawaii, Vulcano in Italien, Popocatépetl und Iztaccíhuatl in Mexiko und Fuji in Japan',
    en: 'World map with four volcanoes that people have long told stories about: Kīlauea on Hawaii, Vulcano in Italy, Popocatépetl and Iztaccíhuatl in Mexico and Fuji in Japan',
  },
  note: { de: 'Der Pazifik liegt hier in der Mitte.', en: 'The Pacific is in the middle here.' },
  markers: [
    {
      at: onWorldMap([-155.287, 19.421]),
      name: {
        de: 'Kīlauea, Hawaii: Pele, Göttin der Vulkane',
        en: 'Kīlauea, Hawaii: Pele, goddess of volcanoes',
      },
    },
    {
      at: onWorldMap([14.962, 38.404]),
      name: {
        de: 'Vulcano, Italien: Vulcanus, römischer Gott des Feuers',
        en: 'Vulcano, Italy: Vulcan, Roman god of fire',
      },
    },
    {
      at: onWorldMap([-98.622, 19.023]),
      name: {
        de: 'Popocatépetl, Mexiko: der Krieger und die Prinzessin Iztaccíhuatl',
        en: 'Popocatépetl, Mexico: the warrior and Princess Iztaccíhuatl',
      },
    },
    {
      at: onWorldMap([138.728, 35.361]),
      name: {
        de: 'Fuji, Japan: heiliger Berg, Ziel von Pilgern',
        en: 'Fuji, Japan: sacred mountain, a place of pilgrimage',
      },
    },
  ],
};

/** Höhen siehe `scripts/lib/mountain-heights.mjs`; ein Test dort prüft die Beschriftung. */
const OLYMPUS_MONS: LabeledGraphicContent = {
  basePath: `${FOLDER}/olympus-mons`,
  height: 907,
  viewBox: [600, 340],
  title: {
    de: 'Zwei Berge im selben Höhenmaßstab: Der Olympus Mons auf dem Mars ist rund 22 Kilometer hoch und damit etwa zweieinhalbmal so hoch wie der Mount Everest mit 8,8 Kilometern',
    en: 'Two mountains at the same height scale: Olympus Mons on Mars is about 22 kilometres high, roughly two and a half times as high as Mount Everest at 8.8 kilometres',
  },
  note: {
    de: 'Nur die Höhen sind maßstäblich. In Wirklichkeit ist der Olympus Mons rund 600 Kilometer breit und seine Hänge sind sehr flach. Gemessen wird auf dem Mars ab einer festgelegten Bezugshöhe, auf der Erde ab dem Meeresspiegel.',
    en: 'Only the heights are to scale. In reality Olympus Mons is about 600 kilometres wide and its slopes are very gentle. On Mars heights are measured from a defined reference level, on Earth from sea level.',
  },
  dashedLine: 'M16 198H505',
  labels: [
    {
      x: 200,
      y: 28,
      text: { de: 'Olympus Mons', en: 'Olympus Mons' },
      strong: true,
      anchor: 'middle',
    },
    { x: 200, y: 52, text: { de: 'rund 22 km', en: 'about 22 km' }, anchor: 'middle' },
    {
      x: 505,
      y: 150,
      text: { de: 'Mount Everest', en: 'Mount Everest' },
      strong: true,
      anchor: 'middle',
    },
    { x: 505, y: 174, text: { de: '8,8 km', en: '8.8 km' }, anchor: 'middle' },
    { x: 200, y: 326, text: { de: 'Mars', en: 'Mars' }, anchor: 'middle' },
    { x: 505, y: 326, text: { de: 'Erde', en: 'Earth' }, anchor: 'middle' },
  ],
};

/** Grafiken des Kapitels „Vulkane und wir“, je Abschnitt eine. */
export const VOLCANOES_AND_US_GRAPHICS = {
  soils: SOILS,
  geothermal: GEOTHERMAL,
  climate: CLIMATE,
  'myths-map': MYTHS_MAP,
  'olympus-mons': OLYMPUS_MONS,
} as const;
