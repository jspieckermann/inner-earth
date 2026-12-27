import type { LabeledGraphicContent } from './labeled-graphic';

const NOTE = { de: 'Nicht maßstäblich: Höhen und Abstände sind stark verändert.', en: 'Not to scale: heights and distances are greatly altered.' };
const MAGMA_CHAMBER = { de: 'Magmakammer', en: 'Magma chamber' };

/** Gemeinsame Angaben aller Schnitte; die Bilder zeichnet `scripts/render-type-sections.mjs`. */
const section = (name: string, content: Pick<LabeledGraphicContent, 'title' | 'labels' | 'arrows'> & Partial<Pick<LabeledGraphicContent, 'note'>>): LabeledGraphicContent => ({
  basePath: `images/knowledge/volcano-types/${name}`,
  height: 1120,
  viewBox: [600, 420],
  note: NOTE,
  ...content,
});

/** Grafiken des Kapitels „Vulkantypen“, je Abschnitt eine. */
export const VOLCANO_TYPES_GRAPHICS = {
  shield: section('shield', {
    title: {
      de: 'Schnitt durch einen Schildvulkan: Der Berg ist flach und sehr breit. Er besteht aus vielen dünnen Lavaströmen übereinander, und dünnflüssige Lava fließt vom Gipfel weit den Hang hinab',
      en: 'Section through a shield volcano: the mountain is low and very wide. It consists of many thin lava flows on top of each other, and runny lava flows far down the slope from the summit',
    },
    labels: [
      { x: 590, y: 90, text: { de: 'Dünnflüssige Lava', en: 'Runny lava' }, strong: true, anchor: 'end', pointer: { from: [500, 98], to: [420, 148] } },
      { x: 14, y: 100, text: { de: 'Viele dünne Lavaströme', en: 'Many thin lava flows' }, pointer: { from: [110, 108], to: [176, 178] } },
      { x: 408, y: 332, text: MAGMA_CHAMBER },
    ],
  }),
  stratovolcano: section('stratovolcano', {
    title: {
      de: 'Schnitt durch einen Schichtvulkan: Ein hoher, steiler Kegel mit Krater. In seinem Inneren wechseln sich Schichten aus Asche und erstarrter Lava ab',
      en: 'Section through a stratovolcano: a tall, steep cone with a crater. Inside, layers of ash and hardened lava alternate',
    },
    labels: [
      { x: 410, y: 46, text: { de: 'Krater', en: 'Crater' }, strong: true, pointer: { from: [404, 42], to: [308, 64] } },
      { x: 14, y: 110, text: { de: 'Ascheschichten', en: 'Layers of ash' }, pointer: { from: [90, 118], to: [190, 192] } },
      { x: 590, y: 110, text: { de: 'Erstarrte Lava', en: 'Hardened lava' }, anchor: 'end', pointer: { from: [510, 118], to: [390, 168] } },
      { x: 408, y: 348, text: MAGMA_CHAMBER },
    ],
  }),
  'cones-and-domes': section('cones-and-domes', {
    title: {
      de: 'Schnitt durch zwei kleine Vulkane: links ein Schlackenkegel mit Krater aus lockeren Lavabrocken, rechts ein runder Lavadom ohne Krater aus zäher Lava',
      en: 'Section through two small volcanoes: on the left a cinder cone with a crater, made of loose lava fragments, on the right a round lava dome without a crater, made of sticky lava',
    },
    labels: [
      { x: 150, y: 112, text: { de: 'Schlackenkegel', en: 'Cinder cone' }, strong: true, anchor: 'middle' },
      { x: 450, y: 104, text: { de: 'Lavadom', en: 'Lava dome' }, strong: true, anchor: 'middle' },
      { x: 14, y: 272, text: { de: 'Lose Brocken', en: 'Loose lumps' }, pointer: { from: [84, 254], to: [104, 208] } },
      { x: 590, y: 272, text: { de: 'Zähe Lava', en: 'Sticky lava' }, anchor: 'end', pointer: { from: [536, 254], to: [498, 196] } },
      { x: 300, y: 364, text: { de: 'Magma', en: 'Magma' }, anchor: 'middle' },
    ],
  }),
  caldera: section('caldera', {
    title: {
      de: 'Schnitt durch eine Caldera: Die Decke über der Magmakammer ist entlang von Rissen eingebrochen. Zurück bleibt ein weiter Kessel mit steilen Wänden, in dem hier ein See liegt',
      en: 'Section through a caldera: the roof above the magma chamber has collapsed along cracks. What remains is a wide basin with steep walls, here filled by a lake',
    },
    labels: [
      { x: 300, y: 130, text: { de: 'Caldera', en: 'Caldera' }, strong: true, anchor: 'middle' },
      { x: 14, y: 84, text: { de: 'Steile Wand', en: 'Steep wall' }, pointer: { from: [100, 92], to: [162, 158] } },
      { x: 300, y: 209, text: { de: 'See', en: 'Lake' }, anchor: 'middle' },
      { x: 300, y: 304, text: { de: 'Eingestürzte Decke', en: 'Collapsed roof' }, anchor: 'middle' },
      { x: 300, y: 402, text: { de: 'Magmakammer, teils leer', en: 'Magma chamber, partly empty' }, anchor: 'middle' },
    ],
    arrows: [
      { from: [206, 236], to: [206, 282] },
      { from: [394, 236], to: [394, 282] },
    ],
  }),
  fissures: section('fissures', {
    note: {
      de: `${NOTE.de} Die Spalte zieht sich weit nach hinten; der Schnitt zeigt nur eine Stelle.`,
      en: `${NOTE.en} The fissure runs far back into the picture; the section shows only one spot.`,
    },
    title: {
      de: 'Schnitt durch einen Spaltenvulkan: Magma steigt in einem langen Riss auf und fließt als Lava über flaches Land. Alte Lavadecken liegen übereinander, einen hohen Berg gibt es nicht',
      en: 'Section through a fissure volcano: magma rises in a long crack and flows as lava over flat land. Old sheets of lava lie on top of each other, and there is no tall mountain',
    },
    labels: [
      { x: 328, y: 350, text: { de: 'Spalte', en: 'Fissure' }, strong: true, pointer: { from: [324, 343], to: [306, 332] } },
      { x: 590, y: 140, text: { de: 'Dünnflüssige Lava', en: 'Runny lava' }, anchor: 'end', pointer: { from: [500, 148], to: [430, 204] } },
      { x: 14, y: 150, text: { de: 'Alte Lavadecken', en: 'Old sheets of lava' }, pointer: { from: [90, 158], to: [112, 226] } },
      { x: 14, y: 350, text: { de: 'Alte Spalte', en: 'Old fissure' }, pointer: { from: [122, 343], to: [142, 336] } },
    ],
  }),
  submarine: section('submarine', {
    title: {
      de: 'Schnitt durch einen Unterwasservulkan: Der Kegel steht am Meeresboden, sein Gipfel liegt unter dem Meeresspiegel. An den Hängen liegt Lava, die im Wasser zu runden Kissen erstarrt ist',
      en: 'Section through a submarine volcano: the cone stands on the ocean floor, and its summit lies below sea level. On its slopes lies lava that has hardened into round pillows in the water',
    },
    labels: [
      { x: 14, y: 60, text: { de: 'Meeresspiegel', en: 'Sea level' } },
      { x: 590, y: 130, text: { de: 'Kissenlava', en: 'Pillow lava' }, strong: true, anchor: 'end', pointer: { from: [520, 138], to: [396, 200] } },
      { x: 398, y: 364, text: { de: 'Magma', en: 'Magma' } },
    ],
  }),
};
