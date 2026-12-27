import type { LabeledGraphicContent } from './labeled-graphic';

const FOLDER = 'images/knowledge/how-volcanoes-erupt';

const MAGMA_AND_GAS: LabeledGraphicContent = {
  basePath: `${FOLDER}/magma-and-gas`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Zwei Vulkane im Vergleich: Links entweicht das Gas aus dünnflüssigem Magma, und Lava sprudelt und fließt aus. Rechts bleiben die Gasblasen in zähem Magma gefangen und zerreißen es zu Asche',
    en: 'Two volcanoes compared: on the left the gas escapes from runny magma, and lava gushes and flows out. On the right the gas bubbles stay trapped in sticky magma and tear it into ash',
  },
  note: { de: 'Nicht maßstäblich: Schlot und Blasen sind stark vergrößert.', en: 'Not to scale: conduit and bubbles are greatly enlarged.' },
  labels: [
    { x: 14, y: 50, text: { de: 'Gas entweicht', en: 'Gas escapes' }, pointer: { from: [90, 58], to: [138, 106] } },
    { x: 200, y: 140, text: { de: 'Lava fließt aus', en: 'Lava flows out' }, pointer: { from: [250, 148], to: [232, 186] } },
    { x: 590, y: 150, text: { de: 'Asche', en: 'Ash' }, strong: true, anchor: 'end', pointer: { from: [548, 132], to: [500, 80] } },
    { x: 190, y: 262, text: { de: 'Dünnflüssiges Magma', en: 'Runny magma' }, strong: true, pointer: { from: [186, 256], to: [166, 256] } },
    { x: 404, y: 312, text: { de: 'Gasblasen', en: 'Gas bubbles' }, anchor: 'end', pointer: { from: [408, 304], to: [436, 292] } },
    { x: 404, y: 362, text: { de: 'Zähes Magma', en: 'Sticky magma' }, strong: true, anchor: 'end', pointer: { from: [408, 356], to: [436, 356] } },
  ],
};

const ERUPTION_TYPES: LabeledGraphicContent = {
  basePath: `${FOLDER}/eruption-types`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Vier Ausbruchsarten nebeneinander, von ruhig bis heftig: eine Lavafontäne mit Lavaströmen, einzelne glühende Lavafetzen, eine kurze dichte Aschewolke mit Brocken und eine sehr hohe Aschesäule, die sich oben wie ein Schirm ausbreitet',
    en: 'Four types of eruption side by side, from calm to violent: a lava fountain with lava flows, single glowing lumps of lava, a short, dense ash cloud with blocks, and a very tall ash column that spreads out at the top like an umbrella',
  },
  note: {
    de: 'Nicht maßstäblich: In Wirklichkeit steigt eine plinianische Aschesäule oft mehr als 20 Kilometer hoch, eine Lavafontäne meist höchstens einige Hundert Meter.',
    en: 'Not to scale: in reality a Plinian ash column often rises more than 20 kilometres, a lava fountain usually a few hundred metres at most.',
  },
  markers: [
    { at: [75, 390], name: { de: 'Hawaiianisch: Lava fließt und sprudelt', en: 'Hawaiian: lava flows and fountains' } },
    { at: [225, 390], name: { de: 'Strombolianisch: Lavafetzen fliegen', en: 'Strombolian: lumps of lava fly' } },
    { at: [375, 390], name: { de: 'Vulkanianisch: kurze, heftige Explosionen', en: 'Vulcanian: short, violent explosions' } },
    { at: [525, 390], name: { de: 'Plinianisch: riesige Aschesäule', en: 'Plinian: gigantic ash column' } },
  ],
};

/** Mittelpunkte der Kugeln siehe `scripts/lib/vei-spheres.mjs`. */
const VEI_LABELS: readonly (readonly [string, number])[] = [
  ['4', 21],
  ['5', 57],
  ['6', 115],
  ['7', 225],
  ['8', 445],
];

const ERUPTION_SIZE: LabeledGraphicContent = {
  basePath: `${FOLDER}/eruption-size`,
  height: 907,
  viewBox: [600, 340],
  title: {
    de: 'Fünf Kugeln für die Stufen 4 bis 8 des Vulkanexplosivitätsindex. Jede fasst zehnmal so viel wie die davor: Die erste ist kaum zu sehen, die letzte ist fast halb so breit wie das Bild',
    en: 'Five spheres for steps 4 to 8 of the Volcanic Explosivity Index. Each holds ten times as much as the one before: the first can hardly be seen, the last is almost half as wide as the picture',
  },
  note: {
    de: 'Der Rauminhalt jeder Kugel zeigt maßstäblich, wie viel Material ein Ausbruch dieser Stufe mindestens auswirft. Die Ziffern nennen den VEI.',
    en: 'The volume of each sphere shows to scale the minimum amount of material an eruption of this step ejects. The digits give the VEI.',
  },
  labels: VEI_LABELS.map(([digit, x]) => ({ x, y: 332, text: { de: digit, en: digit }, strong: true, anchor: 'middle' })),
  facts: [
    { de: 'VEI 4: mindestens 0,1 km³, z. B. Eyjafjallajökull 2010', en: 'VEI 4: at least 0.1 km³, e.g. Eyjafjallajökull 2010' },
    { de: 'VEI 5: mindestens 1 km³, z. B. Mount St. Helens 1980', en: 'VEI 5: at least 1 km³, e.g. Mount St. Helens 1980' },
    { de: 'VEI 6: mindestens 10 km³, z. B. Pinatubo 1991', en: 'VEI 6: at least 10 km³, e.g. Pinatubo 1991' },
    { de: 'VEI 7: mindestens 100 km³, z. B. Tambora 1815', en: 'VEI 7: at least 100 km³, e.g. Tambora 1815' },
    { de: 'VEI 8: mindestens 1.000 km³, z. B. Taupō vor rund 25.500 Jahren', en: 'VEI 8: at least 1,000 km³, e.g. Taupō about 25,500 years ago' },
  ],
};

/** Grafiken des Kapitels „Wie ein Vulkan ausbricht“, je Abschnitt eine. */
export const HOW_VOLCANOES_ERUPT_GRAPHICS = {
  'magma-and-gas': MAGMA_AND_GAS,
  'eruption-types': ERUPTION_TYPES,
  'eruption-size': ERUPTION_SIZE,
};
