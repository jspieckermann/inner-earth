import { Localized } from '../../../core/volcanoes/volcano';
import {
  CrossSection,
  CrossSectionMaterial,
  CrossSectionPart,
  SvgLabel,
} from './volcano-detail-content';

/** Vulkantypen mit eigener Querschnitt-Vorlage; Vulkankomplexe nutzen die Vorlage ihres vorherrschenden Typs. */
export type CrossSectionTemplate =
  'stratovolcano' | 'shield' | 'caldera' | 'lava-dome' | 'volcanic-field' | 'submarine';

export const CROSS_SECTION_TEMPLATES: readonly CrossSectionTemplate[] = [
  'stratovolcano',
  'shield',
  'caldera',
  'lava-dome',
  'volcanic-field',
  'submarine',
];

/** Anpassung eines Teils der Vorlage; nicht genannte Eigenschaften bleiben wie in der Vorlage. */
export type CrossSectionPartOverride = Partial<Omit<CrossSectionPart, 'id'>>;

export interface CrossSectionOptions {
  readonly title: Localized;
  /** Relative Höhe des Reliefs (1 = Vorlage, 0,5 = halb so hoch); Gültigkeitsbereich 0,4–1,4. */
  readonly height?: number;
  /** Relative Breite von Krater bzw. Caldera (1 = Vorlage); Gültigkeitsbereich 0,6–1,3. */
  readonly craterWidth?: number;
  /** Wasserspiegel (Meer oder See) als Anteil der Bildhöhe von oben (0–1) oder `'none'`; Standard je Vorlage. */
  readonly seaLevel?: number | 'none';
  /** x-Position der Beschriftung des Wasserspiegels (`seaLabel`); Standard: über der ersten Wasserfläche. */
  readonly seaLabelX?: number;
  /** Beschriftung der Wasseroberfläche, etwa „Seespiegel“ bei einem See in der Caldera; Standard „Meeresspiegel“. */
  readonly seaLabel?: Localized;
  /** Beschriftung der linken und rechten Seite, z. B. „West · Therasia“. */
  readonly sides?: { readonly west: Localized; readonly east: Localized };
  /** Zusätzliche Teile; `after` nennt den Teil, hinter dem sie in der Liste stehen (sonst am Ende). */
  readonly extraParts?: readonly { readonly part: CrossSectionPart; readonly after?: string }[];
  /** Eigene Beschriftung, Erklärung, Form oder Position einzelner Teile. */
  readonly overrides?: Readonly<Record<string, CrossSectionPartOverride>>;
  /** Teile der Vorlage, die wegfallen; Magmakammer und Schlot lassen sich nicht weglassen (sonst Fehler). */
  readonly omit?: readonly string[];
}

type Point = readonly [number, number];

const WIDTH = 960;
const HEIGHT = 440;
/** Parts, die jede Vorlage hat und die nicht weggelassen werden dürfen. */
export const REQUIRED_PARTS = ['magma', 'conduit'] as const;

const NOTE: SvgLabel = {
  x: 940,
  y: 428,
  text: {
    de: 'Höhen stark überhöht, nicht maßstabsgetreu',
    en: 'Heights strongly exaggerated, not to scale',
  },
  tone: 'muted',
  anchor: 'end',
  small: true,
};

const TEXT = {
  magma: {
    label: { de: 'Magmakammer', en: 'Magma chamber' },
    text: {
      de: 'In einigen Kilometern Tiefe sammelt sich geschmolzenes Gestein. Von hier speist sich jeder Ausbruch.',
      en: 'Molten rock collects a few kilometres below the surface. Every eruption is fed from here.',
    },
  },
  conduit: {
    label: { de: 'Schlot', en: 'Conduit' },
    text: {
      de: 'Durch den Schlot steigt das Magma aus der Kammer zur Oberfläche auf.',
      en: 'Magma rises from the chamber to the surface through the conduit.',
    },
  },
  crater: {
    label: { de: 'Krater', en: 'Crater' },
    text: {
      de: 'Die trichterförmige Öffnung am Gipfel, aus der Lava, Asche und Gase austreten.',
      en: 'The funnel-shaped opening at the summit where lava, ash and gases come out.',
    },
  },
  layers: {
    label: { de: 'Lava- und Ascheschichten', en: 'Layers of lava and ash' },
    text: {
      de: 'Der steile Kegel wächst mit jedem Ausbruch: Lagen aus zäher Lava und Asche legen sich übereinander.',
      en: 'The steep cone grows with every eruption as layers of sticky lava and ash pile up on top of each other.',
    },
  },
  flows: {
    label: { de: 'Lavaströme', en: 'Lava flows' },
    text: {
      de: 'Dünnflüssige Lava fließt weit, bevor sie erstarrt. Viele dünne Ströme bauen einen flachen, breiten Schild.',
      en: 'Runny lava travels far before it cools. Many thin flows build a low, broad shield.',
    },
  },
  caldera: {
    label: { de: 'Caldera', en: 'Caldera' },
    text: {
      de: 'Ein großer Kessel. Er entstand, als nach einem gewaltigen Ausbruch die Decke über der geleerten Magmakammer einbrach.',
      en: 'A large basin. It formed when the roof above the emptied magma chamber collapsed after a huge eruption.',
    },
  },
  wall: {
    label: { de: 'Calderawand', en: 'Caldera wall' },
    text: {
      de: 'Die steilen Wände des Kessels. In ihren Schichten liest man die Geschichte früherer Ausbrüche.',
      en: 'The steep walls of the basin. Their layers record the story of earlier eruptions.',
    },
  },
  sea: {
    label: { de: 'Meer', en: 'Sea' },
    text: {
      de: 'Das Meer reicht bis an den Vulkan heran.',
      en: 'The sea reaches right up to the volcano.',
    },
  },
  dome: {
    label: { de: 'Lavadom', en: 'Lava dome' },
    text: {
      de: 'Sehr zähe Lava quillt aus dem Schlot und türmt sich zu einer steilen Kuppe auf, statt abzufließen.',
      en: 'Very sticky lava squeezes out of the conduit and piles up into a steep mound instead of flowing away.',
    },
  },
  cone: {
    label: { de: 'Schlackenkegel', en: 'Cinder cone' },
    text: {
      de: 'Ein kleiner Kegel aus Lavafetzen und Schlacke, die bei einem einzigen Ausbruch rund um den Schlot niederfallen.',
      en: 'A small cone of lava fragments and cinders that fall around the vent during a single eruption.',
    },
  },
  field: {
    label: { de: 'Weitere Kegel', en: 'Further cones' },
    text: {
      de: 'In einem Vulkanfeld entsteht fast jeder Ausbruch an einer neuen Stelle. So liegen viele kleine Kegel nebeneinander.',
      en: 'In a volcanic field almost every eruption breaks out in a new place, so many small cones sit side by side.',
    },
  },
  seamount: {
    label: { de: 'Vulkankegel', en: 'Volcanic cone' },
    text: {
      de: 'Der Kegel wächst am Meeresgrund. Das Wasser kühlt die Lava rasch ab, oft zu kissenförmigen Wülsten.',
      en: 'The cone grows on the seafloor. The water cools the lava quickly, often into pillow-shaped lumps.',
    },
  },
  ocean: {
    label: { de: 'Meer', en: 'Sea' },
    text: {
      de: 'Der Gipfel liegt unter dem Meeresspiegel. Erreicht ein Ausbruch die Oberfläche, kann aus dem Vulkan eine Insel werden.',
      en: 'The summit lies below sea level. If an eruption reaches the surface, the volcano can become an island.',
    },
  },
} satisfies Record<string, { label: Localized; text: Localized }>;

// ---- Geometrie ----------------------------------------------------------------------------------------------------

const r = (n: number) => Math.round(n);
const path = (points: readonly Point[]) =>
  'M' + points.map(([x, y]) => `${r(x)} ${r(y)}`).join('L') + 'Z';
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;

/** Höhe der Oberfläche an der Stelle x (lineare Interpolation). */
function surfaceAt(surface: readonly Point[], x: number): number {
  const i = Math.max(
    1,
    surface.findIndex(([px]) => px >= x),
  );
  const [a, b] = [surface[i - 1], surface[i]];
  return b[0] === a[0] ? b[1] : a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
}

/** Oberfläche zwischen x0 und x1 mit interpolierten Endpunkten. */
function surfaceBetween(surface: readonly Point[], x0: number, x1: number): Point[] {
  return [
    [x0, surfaceAt(surface, x0)],
    ...surface.filter(([x]) => x > x0 && x < x1),
    [x1, surfaceAt(surface, x1)],
  ];
}

/** Band unter einem Oberflächenstück, `thickness` Bildpunkte dick. */
function band(points: readonly Point[], thickness: number): string {
  return path([...points, ...[...points].reverse().map(([x, y]): Point => [x, y + thickness])]);
}

/** Linse unter einem Oberflächenstück: Unterkante als Bogen, bis `depth` Bildpunkte unter den Endpunkten. */
function lens(points: readonly Point[], depth: number): string {
  const [first, last] = [points[0], points.at(-1)!];
  const span = last[0] - first[0];
  return (
    path(points).slice(0, -1) +
    `C${r(last[0] - span * 0.25)} ${r(last[1] + depth)} ${r(first[0] + span * 0.25)} ${r(first[1] + depth)} ${r(first[0])} ${r(first[1])}Z`
  );
}

/** Flächen unter dem Meeresspiegel oberhalb der Oberfläche, von links nach rechts. */
function submerged(surface: readonly Point[], seaY: number): Point[][] {
  const runs: Point[][] = [];
  let run: Point[] | undefined;
  surface.forEach((p, i) => {
    const prev = surface[i - 1];
    const below = p[1] > seaY;
    if (prev && below !== prev[1] > seaY) {
      const t = (seaY - prev[1]) / (p[1] - prev[1]);
      const cross: Point = [prev[0] + (p[0] - prev[0]) * t, seaY];
      if (below) run = [cross];
      else if (run) {
        runs.push([...run, cross]);
        run = undefined;
      }
    }
    if (below) {
      if (!run) run = i === 0 ? [[p[0], seaY]] : [];
      run.push(p);
    }
  });
  if (run) runs.push([...run, [surface.at(-1)![0], seaY]]);
  return runs;
}

/** Schlot als schmale, leicht gewellte Röhre von der Kammer bis `top`. */
function conduit(cx: number, bottom: number, top: number): string {
  const mid = bottom - (bottom - top) * 0.3;
  return `M${cx - 8} ${bottom}C${cx - 5} ${r(mid)} ${cx - 4} ${r(top + 40)} ${cx - 2} ${top}L${cx + 2} ${top}C${cx + 4} ${r(top + 40)} ${cx + 5} ${r(mid)} ${cx + 8} ${bottom}Z`;
}

interface Geometry {
  readonly surface: readonly Point[];
  readonly parts: readonly CrossSectionPart[];
  /** Wie die Flächen unter dem Meeresspiegel heißen: je Lauf die Kennung des Teils (oder `undefined`). */
  readonly water?: (run: readonly Point[]) => string | undefined;
}

type Builder = (o: { height: number; crater: number; seaY?: number }) => Geometry;

function part(
  id: keyof typeof TEXT,
  d: string,
  material: CrossSectionMaterial,
  marker: Point,
  partId: string = id,
): CrossSectionPart {
  return { id: partId, ...TEXT[id], shape: { d, material }, marker };
}

/** Skaliert Höhen um die Grundlinie `base` und Kraterpunkte (|x − cx| < inner) um die Mitte. */
function shape(
  points: readonly Point[],
  o: { height: number; crater: number },
  base: number,
  cx: number,
  inner: number,
) {
  return points.map(([x, y]): Point => [
    Math.abs(x - cx) < inner ? cx + (x - cx) * o.crater : x,
    base - (base - y) * o.height,
  ]);
}

const stratovolcano: Builder = (o) => {
  const cx = 480;
  const s = shape(
    [
      [0, 300],
      [120, 292],
      [220, 270],
      [300, 232],
      [360, 180],
      [410, 118],
      [440, 78],
      [456, 64],
      [470, 78],
      [480, 82],
      [490, 78],
      [504, 64],
      [520, 78],
      [550, 118],
      [600, 180],
      [660, 232],
      [740, 270],
      [840, 292],
      [960, 300],
    ],
    o,
    300,
    cx,
    30,
  );
  const rim = surfaceAt(s, cx);
  return {
    surface: s,
    parts: [
      part('magma', ellipse(cx, 398, 140, 28), 'magma', [cx, 398]),
      part('conduit', conduit(cx, 372, r(rim)), 'conduit', [cx, 330]),
      part(
        'crater',
        band(
          s.filter(([x]) => Math.abs(x - cx) <= 26 * o.crater + 2),
          10,
        ),
        'lava',
        [cx, r(rim) - 44],
      ),
      part('layers', lens(surfaceBetween(s, 140, 820), 70), 'strata', [
        300,
        r(surfaceAt(s, 300)) + 24,
      ]),
    ],
  };
};

const shield: Builder = (o) => {
  const cx = 480;
  const s = shape(
    [
      [0, 300],
      [160, 284],
      [300, 254],
      [400, 228],
      [452, 216],
      [466, 226],
      [494, 226],
      [508, 216],
      [560, 228],
      [660, 254],
      [800, 284],
      [960, 300],
    ],
    o,
    300,
    cx,
    40,
  );
  const top = r(surfaceAt(s, cx));
  return {
    surface: s,
    parts: [
      part('magma', ellipse(cx, 400, 170, 22), 'magma', [cx, 400]),
      part('conduit', conduit(cx, 378, top), 'conduit', [cx, 330]),
      part(
        'crater',
        band(
          s.filter(([x]) => Math.abs(x - cx) <= 28 * o.crater + 2),
          8,
        ),
        'lava',
        [cx, top - 44],
      ),
      part('flows', lens(surfaceBetween(s, 60, 900), 30), 'lava', [
        280,
        r(surfaceAt(s, 280)) + 12,
      ]),
    ],
  };
};

const caldera: Builder = (o) => {
  const cx = 510;
  const s = shape(
    [
      [0, 250],
      [60, 232],
      [120, 200],
      [150, 170],
      [215, 140],
      [300, 116],
      [312, 128],
      [322, 170],
      [330, 230],
      [340, 300],
      [360, 318],
      [680, 318],
      [690, 260],
      [698, 170],
      [705, 112],
      [714, 92],
      [760, 98],
      [820, 112],
      [880, 148],
      [912, 170],
      [940, 196],
      [960, 210],
    ],
    o,
    300,
    cx,
    200,
  );
  const [left, right] = [cx + (340 - cx) * o.crater, cx + (686 - cx) * o.crater];
  const rimLens = (points: Point[], [c1, c2]: [Point, Point]) =>
    path(points).slice(0, -1) +
    `C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(points[0][0])} ${r(points[0][1])}Z`;
  const leftWall = surfaceBetween(s, 70, left);
  const rightWall = surfaceBetween(s, right, 948);
  const floor = r(surfaceAt(s, cx));
  const basinRun = (run: readonly Point[]) => run.some(([x]) => x > left && x < right);
  const inBasin = o.seaY !== undefined && submerged(s, o.seaY).some(basinRun);
  return {
    surface: s,
    parts: [
      part('magma', ellipse(cx - 10, 392, 150, 28), 'magma', [cx - 10, 392]),
      part('conduit', conduit(cx - 10, 372, floor), 'conduit', [cx - 10, 348]),
      part(
        'caldera',
        inBasin
          ? ''
          : band(
              s.filter(([x]) => x >= left - 20 && x <= right + 20),
              12,
            ),
        inBasin ? 'water' : 'lava',
        [cx + 118 * o.crater, floor - 50],
      ),
      part(
        'wall',
        rimLens(leftWall, [
          [left - 50, leftWall.at(-1)![1] + 30],
          [160, leftWall[0][1] + 74],
        ]) +
          ' ' +
          rimLens(rightWall, [
            [858, rightWall.at(-1)![1] + 74],
            [right + 50, rightWall[0][1] + 30],
          ]),
        'strata',
        [236, r(surfaceAt(s, 236)) + 62],
      ),
      part('sea', '', 'water', [52, (o.seaY ?? 0) + 26]),
    ],
    water: (run) => (basinRun(run) ? 'caldera' : 'sea'),
  };
};

const lavaDome: Builder = (o) => {
  const cx = 480;
  const s = shape(
    [
      [0, 300],
      [200, 296],
      [340, 284],
      [376, 256],
      [398, 206],
      [420, 166],
      [450, 142],
      [480, 136],
      [510, 142],
      [540, 166],
      [562, 206],
      [584, 256],
      [620, 284],
      [760, 296],
      [960, 300],
    ],
    o,
    300,
    cx,
    0,
  );
  const dome = surfaceBetween(s, 350, 610);
  return {
    surface: s,
    parts: [
      part('magma', ellipse(cx, 400, 120, 26), 'magma', [cx, 400]),
      part('conduit', conduit(cx, 376, 290), 'conduit', [cx, 334]),
      part('dome', path([...dome, [610, 292], [350, 292]]), 'lava', [cx, r(surfaceAt(s, cx)) + 60]),
    ],
  };
};

const volcanicField: Builder = (o) => {
  const cone = (cx: number, h: number, w: number, crater: boolean): Point[] => [
    [cx - w, 300],
    [cx - w * 0.45, 300 - h * 0.7],
    [cx - w * 0.2, 300 - h],
    ...(crater
      ? ([
          [cx - w * 0.08, 300 - h * 0.86],
          [cx + w * 0.08, 300 - h * 0.86],
        ] as Point[])
      : []),
    [cx + w * 0.2, 300 - h],
    [cx + w * 0.45, 300 - h * 0.7],
    [cx + w, 300],
  ];
  const [west, main, east] = [
    cone(250, 58, 70, false),
    cone(480, 96, 110, true),
    cone(720, 44, 56, false),
  ];
  const s = shape([[0, 300], ...west, ...main, ...east, [960, 300]], o, 300, 480, 0);
  const lift = (points: Point[]) => shape(points, o, 300, 480, 0);
  const top = r(surfaceAt(s, 480));
  return {
    surface: s,
    parts: [
      part('magma', ellipse(480, 398, 190, 22), 'magma', [480, 398]),
      part('conduit', conduit(480, 376, top), 'conduit', [480, 350]),
      part('cone', path(lift(main)), 'lava', [480, top + 46]),
      part('field', path(lift(west)) + ' ' + path(lift(east)), 'lava', [
        250,
        r(surfaceAt(s, 250)) + 30,
      ]),
    ],
  };
};

const submarine: Builder = (o) => {
  const cx = 480;
  const s = shape(
    [
      [0, 372],
      [200, 366],
      [330, 330],
      [400, 268],
      [440, 214],
      [464, 196],
      [474, 206],
      [486, 206],
      [496, 196],
      [520, 214],
      [560, 268],
      [630, 330],
      [760, 366],
      [960, 372],
    ],
    o,
    372,
    cx,
    24,
  );
  const top = r(surfaceAt(s, cx));
  return {
    surface: s,
    parts: [
      part('magma', ellipse(cx, 414, 130, 18), 'magma', [cx, 414]),
      part('conduit', conduit(cx, 396, top), 'conduit', [cx, 350]),
      part('seamount', lens(surfaceBetween(s, 250, 710), 44), 'strata', [
        380,
        r(surfaceAt(s, 380)) + 20,
      ]),
      part('ocean', '', 'water', [120, (o.seaY ?? 0) + 60], 'sea'),
    ],
    water: () => 'sea',
  };
};

const BUILDERS: Readonly<Record<CrossSectionTemplate, Builder>> = {
  stratovolcano,
  shield,
  caldera,
  'lava-dome': lavaDome,
  'volcanic-field': volcanicField,
  submarine,
};

const DEFAULT_SEA_LEVEL: Partial<Record<CrossSectionTemplate, number>> = { submarine: 0.14 };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Höhe der Nummer des Meeres am linken Rand: mitten im Wasser, aber nicht tiefer als 26 Bildpunkte. */
function seaMarkerY(surface: readonly Point[], seaY: number): number {
  return r(seaY + Math.max(14, Math.min(26, (surfaceAt(surface, 52) - seaY) / 2)));
}

/**
 * Prüft die Optionen gegen die Teile der Vorlage und wirft bei Tippfehlern, damit sie nicht unbemerkt die
 * Standardtexte der Vorlage auf die Seite bringen: unbekannte Kennungen in `overrides`, `omit` und `extraParts[].after`,
 * doppelte Kennungen und das Weglassen von Magmakammer oder Schlot.
 */
function checkOptions(template: CrossSectionTemplate, options: CrossSectionOptions, ids: readonly string[]): void {
  const known = new Set(ids);
  const problems: string[] = [];
  const unknown = (where: string, list: readonly string[]) => {
    const wrong = list.filter((id) => !known.has(id));
    if (wrong.length > 0) problems.push(`unbekannte Teile in ${where}: ${wrong.join(', ')}`);
  };
  unknown('overrides', Object.keys(options.overrides ?? {}));
  unknown('omit', options.omit ?? []);
  unknown('extraParts.after', (options.extraParts ?? []).flatMap((e) => (e.after ? [e.after] : [])));
  const required = (options.omit ?? []).filter((id) => (REQUIRED_PARTS as readonly string[]).includes(id));
  if (required.length > 0) problems.push(`nicht weglassbar: ${required.join(', ')}`);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicates.length > 0) problems.push(`doppelte Teile: ${duplicates.join(', ')}`);
  if (problems.length > 0) {
    throw new Error(`Querschnitt-Vorlage ${template} (Teile: ${ids.join(', ')}): ${problems.join('; ')}`);
  }
}

/**
 * Baut den beschrifteten Querschnitt eines Vulkans aus der Vorlage seines Typs (viewBox 960 × 440). Teile unter dem
 * Meeresspiegel (Meer, gefüllte Caldera) ergeben sich aus der Oberfläche; ohne Meer entfallen sie.
 */
export function crossSectionFromTemplate(
  template: CrossSectionTemplate,
  options: CrossSectionOptions,
): CrossSection {
  const sea = options.seaLevel ?? DEFAULT_SEA_LEVEL[template] ?? 'none';
  const seaY = sea === 'none' ? undefined : r(clamp(sea, 0, 1) * HEIGHT);
  const geometry = BUILDERS[template]({
    height: clamp(options.height ?? 1, 0.4, 1.4),
    crater: clamp(options.craterWidth ?? 1, 0.6, 1.3),
    seaY,
  });

  // Vorlagen ohne eigene Wasserflächen (z. B. Schichtvulkan als Insel) bekommen das Meer als eigenen Teil.
  const ownWater = geometry.water !== undefined;
  const templateParts = ownWater
    ? geometry.parts
    : [...geometry.parts, part('sea', '', 'water', [52, seaMarkerY(geometry.surface, seaY ?? 0)])];
  const waterOf = geometry.water ?? (() => 'sea');
  checkOptions(template, options, [...templateParts.map((p) => p.id), ...(options.extraParts ?? []).map((e) => e.part.id)]);

  const water = new Map<string, string[]>();
  const runs = seaY === undefined ? [] : submerged(geometry.surface, seaY);
  for (const run of runs) {
    const id = waterOf(run);
    if (id) water.set(id, [...(water.get(id) ?? []), path(run)]);
  }

  const omit = new Set(options.omit ?? []);
  let parts: CrossSectionPart[] = templateParts
    .map((p) =>
      water.has(p.id)
        ? { ...p, shape: { ...p.shape, d: water.get(p.id)!.join(' '), material: 'water' as const } }
        : p,
    )
    .filter((p) => p.shape.d !== '' && !omit.has(p.id));
  for (const { part: extra, after } of options.extraParts ?? []) {
    const at = after ? parts.findIndex((p) => p.id === after) : -1;
    parts.splice(at >= 0 ? at + 1 : parts.length, 0, extra);
  }
  parts = parts.map((p) => ({ ...p, ...options.overrides?.[p.id] }));

  const labels: SvgLabel[] = [];
  if (options.sides) {
    labels.push({ x: 20, y: 34, text: options.sides.west, tone: 'land' });
    labels.push({ x: 940, y: 34, text: options.sides.east, tone: 'land', anchor: 'end' });
  }
  // Beschriftung über der ersten Wasserfläche, damit sie nicht auf Gestein liegt (z. B. Caldera im Landesinneren).
  if (seaY !== undefined) {
    const seaLabelX = options.seaLabelX ?? (runs.length > 0 && runs[0][0][0] > 20 ? r(runs[0][0][0] + 8) : 20);
    labels.push({ x: seaLabelX, y: seaY - 10, text: options.seaLabel ?? { de: 'Meeresspiegel', en: 'Sea level' }, tone: 'muted' });
  }
  labels.push(NOTE);

  return {
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    title: options.title,
    ...(seaY !== undefined && { seaLevelY: seaY }),
    ground: 'M' + geometry.surface.map(([x, y]) => `${r(x)} ${r(y)}`).join('L') + `V${HEIGHT}H0Z`,
    parts,
    labels,
  };
}
