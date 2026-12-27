import type { LabeledGraphicContent } from './labeled-graphic';

const FOLDER = 'images/knowledge/what-volcanoes-eject';

const EJECTA: LabeledGraphicContent = {
  basePath: `${FOLDER}/ejecta`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Drei Größenklassen nebeneinander: links ein Häufchen Asche, unter der Lupe scharfkantige Splitter. In der Mitte Lapilli neben einer Haselnuss. Rechts eine rissige Bombe, größer als der Fußball daneben',
    en: 'Three size classes side by side: on the left a small heap of ash, sharp-edged splinters under the magnifying glass. In the middle lapilli next to a hazelnut. On the right a cracked bomb, larger than the football beside it',
  },
  note: {
    de: 'Jedes Feld hat seinen eigenen Maßstab. Die Splitter unter der Lupe sind stark vergrößert.',
    en: 'Each panel has its own scale. The splinters under the magnifying glass are greatly enlarged.',
  },
  labels: [
    { x: 100, y: 36, text: { de: 'Asche', en: 'Ash' }, strong: true, anchor: 'middle' },
    { x: 100, y: 64, text: { de: 'unter 2 mm', en: 'under 2 mm' }, anchor: 'middle' },
    {
      x: 100,
      y: 360,
      text: { de: 'wie Sand und Staub', en: 'like sand and dust' },
      anchor: 'middle',
    },
    { x: 300, y: 36, text: { de: 'Lapilli', en: 'Lapilli' }, strong: true, anchor: 'middle' },
    { x: 300, y: 64, text: { de: '2 bis 64 mm', en: '2 to 64 mm' }, anchor: 'middle' },
    {
      x: 300,
      y: 360,
      text: { de: 'wie Erbse und Nuss', en: 'like pea and nut' },
      anchor: 'middle',
    },
    { x: 500, y: 36, text: { de: 'Bombe', en: 'Bomb' }, strong: true, anchor: 'middle' },
    { x: 500, y: 64, text: { de: 'über 64 mm', en: 'over 64 mm' }, anchor: 'middle' },
    { x: 500, y: 360, text: { de: 'wie ein Ball', en: 'like a ball' }, anchor: 'middle' },
  ],
};

const GASES: LabeledGraphicContent = {
  basePath: `${FOLDER}/gases`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Gase steigen aus einem Krater auf, dargestellt als 20 Kugeln: 17 stehen für Wasserdampf, zwei für Kohlendioxid und eine für Schwefeldioxid',
    en: 'Gases rise from a crater, shown as 20 balls: 17 stand for water vapour, two for carbon dioxide and one for sulphur dioxide',
  },
  note: {
    de: 'Ungefähre Verteilung: Die Anteile sind von Vulkan zu Vulkan verschieden. In Wirklichkeit sind die Gase unsichtbar; was man als Wolke sieht, sind Wassertröpfchen und Asche.',
    en: 'Approximate shares: they differ from volcano to volcano. In reality the gases are invisible; what you see as a cloud is water droplets and ash.',
  },
  labels: [
    {
      x: 14,
      y: 62,
      text: { de: 'Kohlendioxid', en: 'Carbon dioxide' },
      pointer: { from: [120, 70], to: [196, 98] },
    },
    {
      x: 14,
      y: 176,
      text: { de: 'Wasserdampf', en: 'Water vapour' },
      strong: true,
      pointer: { from: [150, 168], to: [218, 152] },
    },
    {
      x: 590,
      y: 176,
      text: { de: 'Schwefeldioxid', en: 'Sulphur dioxide' },
      anchor: 'end',
      pointer: { from: [490, 158], to: [406, 108] },
    },
  ],
};

const PYROCLASTIC_FLOW: LabeledGraphicContent = {
  basePath: `${FOLDER}/pyroclastic-flow`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Eine Glutlawine rast einen Vulkanhang hinab auf zwei Häuser zu: Unten am Boden fließt ein dichter, glühend heißer Strom, darüber quillt eine hohe graue Aschewolke',
    en: 'A pyroclastic flow races down a volcano’s slope towards two houses: along the ground runs a dense, glowing hot current, above it billows a tall grey ash cloud',
  },
  note: { de: 'Nicht maßstäblich.', en: 'Not to scale.' },
  labels: [
    {
      x: 590,
      y: 70,
      text: { de: 'Wolke aus heißer Asche', en: 'Cloud of hot ash' },
      anchor: 'end',
      pointer: { from: [420, 80], to: [345, 120] },
    },
    {
      x: 14,
      y: 334,
      text: { de: 'Dichter Strom: Gestein,', en: 'Dense current: rock,' },
      strong: true,
      pointer: { from: [120, 312], to: [150, 204] },
    },
    { x: 14, y: 360, text: { de: 'Asche und heißes Gas', en: 'ash and hot gas' }, strong: true },
  ],
  arrows: [{ from: [276, 318], to: [372, 368] }],
};

const LAHAR: LabeledGraphicContent = {
  basePath: `${FOLDER}/lahar`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Blick in ein Tal unter einem vereisten Vulkan: Ein brauner Schlammstrom mit Felsblöcken füllt den Talboden und begräbt ein Haus bis zum Dach. Die Häuser oberhalb des Tals stehen trocken',
    en: 'View into a valley below an ice-capped volcano: a brown mudflow with boulders fills the valley floor and buries a house up to its roof. The houses above the valley stay dry',
  },
  note: { de: 'Nicht maßstäblich.', en: 'Not to scale.' },
  labels: [
    {
      x: 590,
      y: 56,
      text: { de: 'Eis und Schnee', en: 'Ice and snow' },
      anchor: 'end',
      pointer: { from: [436, 58], to: [342, 122] },
    },
    {
      x: 14,
      y: 290,
      text: { de: 'Haus im Tal', en: 'House in valley' },
      pointer: { from: [160, 283], to: [214, 285] },
    },
    {
      x: 590,
      y: 252,
      text: { de: 'Häuser oben', en: 'Houses above' },
      anchor: 'end',
      pointer: { from: [540, 234], to: [530, 206] },
    },
    {
      x: 300,
      y: 402,
      text: { de: 'Schlamm und Felsblöcke', en: 'Mud and boulders' },
      strong: true,
      anchor: 'middle',
      pointer: { from: [300, 382], to: [300, 340] },
    },
  ],
};

/** Grafiken des Kapitels „Was ein Vulkan ausstößt“, je Abschnitt eine. */
export const WHAT_VOLCANOES_EJECT_GRAPHICS = {
  ejecta: EJECTA,
  gases: GASES,
  'pyroclastic-flow': PYROCLASTIC_FLOW,
  lahar: LAHAR,
} as const;
