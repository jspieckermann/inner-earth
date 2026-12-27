import type { LabeledGraphicContent } from './labeled-graphic';

const FOLDER = 'images/knowledge/hazards';

/** Lage von Balken und Achse siehe `scripts/lib/reach-scale.mjs`; ein Test dort prüft die Beschriftung. */
const REACH: LabeledGraphicContent = {
  basePath: `${FOLDER}/reach`,
  height: 907,
  viewBox: [600, 340],
  title: {
    de: 'Vier Balken vergleichen, wie weit Gefahren ungefähr reichen: Lavastrom meist bis etwa 10 Kilometer, Glutlawine meist bis etwa 15 Kilometer, Lahar manchmal über 80 Kilometer. Der Balken für Asche ragt über 1.000 Kilometer hinaus',
    en: 'Four bars compare roughly how far hazards reach: lava flow mostly up to about 10 kilometres, pyroclastic flow mostly up to about 15 kilometres, lahar sometimes over 80 kilometres. The bar for ash extends beyond 1,000 kilometres',
  },
  note: {
    de: 'Die Skala ist nicht gleichmäßig: Jeder Abschnitt steht für zehnmal so viele Kilometer wie der davor. Alle Werte sind ungefähr; einzelne Ausbrüche reichten weiter.',
    en: 'The scale is not even: each section stands for ten times as many kilometres as the one before. All values are approximate; some eruptions reached further.',
  },
  labels: [
    {
      x: 46,
      y: 54,
      text: { de: 'Lavastrom: meist bis etwa 10 km', en: 'Lava flow: mostly up to about 10 km' },
      strong: true,
    },
    {
      x: 46,
      y: 120,
      text: {
        de: 'Glutlawine: meist bis etwa 15 km',
        en: 'Pyroclastic flow: mostly up to about 15 km',
      },
      strong: true,
    },
    {
      x: 46,
      y: 186,
      text: { de: 'Lahar: manchmal über 80 km', en: 'Lahar: sometimes over 80 km' },
      strong: true,
    },
    {
      x: 46,
      y: 252,
      text: {
        de: 'Asche: oft Hunderte, auch Tausende km',
        en: 'Ash: often hundreds, even thousands of km',
      },
      strong: true,
    },
    { x: 40, y: 330, text: { de: '1 km', en: '1 km' }, anchor: 'middle' },
    { x: 213, y: 330, text: { de: '10 km', en: '10 km' }, anchor: 'middle' },
    { x: 387, y: 330, text: { de: '100 km', en: '100 km' }, anchor: 'middle' },
    { x: 560, y: 330, text: { de: '1.000', en: '1,000' }, anchor: 'middle' },
  ],
};

const MONITORING: LabeledGraphicContent = {
  basePath: `${FOLDER}/monitoring`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Ein Vulkan, unter dem sich Magma sammelt, umgeben von fünf Messgeräten: Seismometer und GPS-Station an den Hängen, eine Drohne in der Gasfahne, eine Kamera am Fuß und ein Satellit im All',
    en: 'A volcano with magma collecting beneath it, surrounded by five measuring devices: a seismometer and a GPS station on the slopes, a drone in the gas plume, a camera at the foot and a satellite in space',
  },
  note: {
    de: 'Nicht maßstäblich: Die Geräte sind stark vergrößert.',
    en: 'Not to scale: the devices are greatly enlarged.',
  },
  markers: [
    {
      at: [118, 232],
      name: {
        de: 'Seismometer: spürt kleinste Erdbeben',
        en: 'Seismometer: senses the tiniest earthquakes',
      },
    },
    {
      at: [478, 236],
      name: {
        de: 'GPS-Station: misst, ob sich der Boden hebt',
        en: 'GPS station: measures whether the ground rises',
      },
    },
    {
      at: [396, 88],
      name: {
        de: 'Gasmessung: prüft Menge und Art der Gase',
        en: 'Gas measurement: checks the amount and type of gases',
      },
    },
    {
      at: [560, 256],
      name: { de: 'Kamera: zeigt Asche, Dampf und Hitze', en: 'Camera: shows ash, steam and heat' },
    },
    {
      at: [72, 104],
      name: {
        de: 'Satellit: sieht Wärme, Asche und Bodenhebung',
        en: 'Satellite: sees heat, ash and rising ground',
      },
    },
  ],
};

const FORECASTING: LabeledGraphicContent = {
  basePath: `${FOLDER}/forecasting`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Zwei Aufzeichnungen eines Seismometers: Oben werden die Ausschläge immer stärker, bis der Vulkan ausbricht. Unten nehmen sie ebenfalls zu, klingen dann aber wieder ab, ohne Ausbruch',
    en: 'Two recordings of a seismometer: in the upper one the swings grow stronger and stronger until the volcano erupts. In the lower one they also grow, but then fade away again without an eruption',
  },
  note: {
    de: 'Vereinfachte Zeichnung, keine echte Messung. Die Zeit läuft von links nach rechts und kann Stunden, Wochen oder Monate bedeuten.',
    en: 'Simplified drawing, not a real measurement. Time runs from left to right and can mean hours, weeks or months.',
  },
  labels: [
    {
      x: 16,
      y: 26,
      text: { de: 'Unruhe, dann Ausbruch', en: 'Unrest, then an eruption' },
      strong: true,
    },
    { x: 80, y: 68, text: { de: 'ruhig', en: 'calm' }, anchor: 'middle' },
    { x: 300, y: 68, text: { de: 'Unruhe', en: 'unrest' }, anchor: 'middle' },
    { x: 514, y: 176, text: { de: 'Ausbruch', en: 'eruption' }, anchor: 'middle' },
    {
      x: 16,
      y: 222,
      text: { de: 'Unruhe, die wieder abklingt', en: 'Unrest that fades away again' },
      strong: true,
    },
    { x: 80, y: 272, text: { de: 'ruhig', en: 'calm' }, anchor: 'middle' },
    { x: 300, y: 270, text: { de: 'Unruhe', en: 'unrest' }, anchor: 'middle' },
    { x: 514, y: 272, text: { de: 'ruhig', en: 'calm' }, anchor: 'middle' },
  ],
};

const SAFETY: LabeledGraphicContent = {
  basePath: `${FOLDER}/safety`,
  height: 1120,
  viewBox: [600, 420],
  title: {
    de: 'Ein Vulkan bricht aus. Der Vulkan und das Tal davor sind als Gefahrenzone rot eingefärbt, eine Schranke sperrt den Weg dorthin. Ein Pfeil zeigt aus dem Tal hinauf zu Häusern an einem sicheren Ort',
    en: 'A volcano erupts. The volcano and the valley in front of it are tinted red as a danger zone, and a barrier closes the way in. An arrow points out of the valley up to houses in a safe place',
  },
  note: {
    de: 'Nur ein Beispiel, nicht maßstäblich. Wo es wirklich sicher ist, sagen die örtlichen Behörden.',
    en: 'Only an example, not to scale. The local authorities say where it is really safe.',
  },
  labels: [
    {
      x: 130,
      y: 320,
      text: { de: 'Gefahrenzone', en: 'Danger zone' },
      strong: true,
      anchor: 'middle',
    },
    {
      x: 260,
      y: 402,
      text: { de: 'Schlammstrom im Tal', en: 'Mudflow in the valley' },
      anchor: 'middle',
      pointer: { from: [310, 382], to: [335, 328] },
    },
    {
      x: 380,
      y: 262,
      text: { de: 'Sperre', en: 'Barrier' },
      anchor: 'end',
      pointer: { from: [370, 270], to: [398, 296] },
    },
    { x: 590, y: 164, text: { de: 'Sicherer Ort', en: 'Safe place' }, strong: true, anchor: 'end' },
  ],
  arrows: [{ from: [414, 270], to: [464, 196] }],
};

/** Grafiken des Kapitels „Gefahren & Schutz“, je Abschnitt eine. */
export const HAZARDS_GRAPHICS = {
  reach: REACH,
  monitoring: MONITORING,
  forecasting: FORECASTING,
  safety: SAFETY,
} as const;
