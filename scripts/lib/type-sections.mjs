// Umrisse der sechs Schnitte im Kapitel „Vulkantypen“. Material und Zeichnung sind dieselben wie bei den Querschnitten
// der Detailseiten (cross-section-scene.mjs). Die Beschriftungen im Kapitel nutzen 600 × 420, dasselbe Seitenverhältnis.

/** Breite und Höhe der Zeichnung. */
export const SIZE = [960, 672];

const [WIDTH, HEIGHT] = SIZE;
const round = (n) => Math.round(n * 10) / 10;
const line = (points) => 'M' + points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L');
const closed = (points) => `${line(points)}Z`;

/** Punkte der Fläche `y(x)` von `from` bis `to`. */
function along(y, from = 0, to = WIDTH, step = 6) {
  const count = Math.max(1, Math.ceil((to - from) / step));
  return Array.from({ length: count + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / count;
    return [x, y(x)];
  });
}
/** Fläche zwischen zwei Linien. */
const between = (top, bottom, from, to) => closed([...along(top, from, to), ...along(bottom, from, to).reverse()]);
const groundBelow = (y) => closed([...along(y), [WIDTH, HEIGHT], [0, HEIGHT]]);
const ellipse = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;

/** Aufstiegsweg von `[x, y]` unten nach oben, nach oben schmaler. */
function conduit([x0, y0], [x1, y1], below = 11, above = 6) {
  const center = (t) => x0 + (x1 - x0) * t + 4 * Math.sin(t * 7) * t * (1 - t);
  const side = (sign) =>
    Array.from({ length: 21 }, (_, i) => i / 20).map((t) => [center(t) + sign * (below + (above - below) * t), y0 + (y1 - y0) * t]);
  return closed([...side(-1), ...side(1).reverse()]);
}

const cone = (x, at, reach, power) => Math.max(0, 1 - Math.abs(x - at) / reach) ** power;
const dent = (x, at, width) => Math.exp(-(((x - at) / width) ** 2));
const bumps = (x) => 2.5 * Math.sin(x * 0.021) + 1.5 * Math.sin(x * 0.057 + 1);

function shield() {
  const profile = (height) => (x) => 340 - height * Math.max(0, 1 - (Math.abs(x - 480) / 500) ** 1.35) + 0.8 * bumps(x);
  const top = (x) => profile(128)(x) + 16 * dent(x, 480, 20);
  const layers = [128, 100, 72, 44].map((height, i) => ({
    material: 'lava',
    d: between(i ? profile(height) : top, profile(height - 28), 24, 936),
  }));
  return {
    ground: groundBelow(top),
    parts: [
      ...layers,
      { material: 'magma', d: ellipse(480, 520, 150, 38) },
      { material: 'conduit', d: conduit([480, 500], [480, top(480)]) },
      // Lavastrom vom Gipfel bis in die Ebene
      { material: 'conduit', d: between((x) => top(x) - 7, (x) => top(x) + 4, 484, 850) },
    ],
  };
}

function stratovolcano() {
  const flank = (height, reach) => (x) => 360 - height * cone(x, 480, reach, 1.45) + bumps(x);
  const top = (x) => flank(300, 330)(x) + 46 * dent(x, 480, 17);
  // Erstarrte Lavaströme zwischen den Ascheschichten, abwechselnd links und rechts, an den Enden dünner
  const flow = (depth, from, to) => ({
    material: 'lava',
    d: between((x) => top(x) + depth, (x) => top(x) + depth + 16 * Math.sqrt(Math.max(0, Math.sin((Math.PI * (x - from)) / (to - from)))), from, to),
  });
  return {
    ground: groundBelow(top),
    parts: [
      { material: 'strata', d: between(top, (x) => 378 + 8 * Math.sin((x - 160) / 200), 160, 800) },
      flow(0, 270, 440),
      flow(30, 512, 690),
      flow(60, 320, 452),
      flow(92, 506, 640),
      { material: 'magma', d: ellipse(480, 545, 150, 42) },
      { material: 'conduit', d: conduit([480, 520], [480, top(480)]) },
      { material: 'conduit', d: conduit([478, 300], [612, top(612)], 6, 4) },
    ],
  };
}

function conesAndDomes() {
  const base = (x) => 360 + bumps(x);
  const cinder = (x) => base(x) - 172 * cone(x, 240, 185, 1.05) + 62 * dent(x, 240, 26);
  const dome = (x) => base(x) - 142 * Math.max(0, 1 - (Math.abs(x - 720) / 118) ** 2.6) ** 0.62 - (Math.abs(x - 720) < 112 ? 5 * Math.sin(x * 0.21) : 0);
  const top = (x) => (x < 480 ? cinder(x) : dome(x));
  return {
    // Der Dom ist massives Gestein wie der Untergrund, der Schlackenkegel ein Haufen loser Brocken
    ground: groundBelow((x) => (x < 480 ? base(x) : dome(x))),
    parts: [
      { material: 'lava', d: between(cinder, base, 56, 424) },
      { material: 'magma', d: ellipse(240, 570, 92, 32) },
      { material: 'magma', d: ellipse(720, 570, 92, 32) },
      { material: 'conduit', d: conduit([240, 550], [240, top(240)], 9, 6) },
      // Zähe Lava staut sich im Dom
      { material: 'conduit', d: conduit([720, 550], [720, 300], 12, 15) },
    ],
  };
}

function caldera() {
  const [left, right] = [250, 710];
  const outside = (x) => 330 - 112 * Math.min(1, Math.max(0, x < 480 ? x / left : (WIDTH - x) / (WIDTH - right))) ** 1.5 + bumps(x);
  const floor = (x) => 356 + 1.5 * bumps(x) - 26 * dent(x, 560, 34);
  const top = (x) => {
    const inside = Math.min(x - left, right - x);
    if (inside <= 0) return outside(x);
    const t = Math.min(1, inside / 34);
    return outside(x) * (1 - t) + floor(x) * t;
  };
  const lake = 300;
  const THICKNESS = 150;
  // Dieselben Schichten liegen außen oben und in der abgesunkenen Scholle tiefer
  const flank = (from, to) => ({ material: 'strata', d: between(outside, (x) => outside(x) + THICKNESS, from, to) });
  return {
    ground: groundBelow(top),
    parts: [
      { material: 'water', d: between(() => lake, (x) => Math.max(lake, top(x)), left + 8, right - 8) },
      flank(0, left),
      flank(right, WIDTH),
      { material: 'strata', d: between(floor, (x) => floor(x) + THICKNESS, left + 34, right - 34) },
      { material: 'magma', d: `M264 512L696 512C716 552 640 594 480 594C320 594 244 552 264 512Z` },
      // Ringbrüche, an denen die Decke absank
      { material: 'conduit', d: conduit([left + 26, 522], [left + 32, 362], 6, 3) },
      { material: 'conduit', d: conduit([right - 26, 522], [right - 32, 362], 6, 3) },
    ],
  };
}

function fissures() {
  const base = (x) => 330 + bumps(x);
  const rampart = (x) => base(x) - 34 * dent(x, 446, 20) - 9 * dent(x, 514, 20);
  const sheet = (depth, from, to) => ({ material: 'lava', d: between((x) => base(x) + depth, (x) => base(x) + depth + 24, from, to) });
  return {
    ground: groundBelow(base),
    parts: [
      sheet(0, 0, WIDTH),
      sheet(26, 0, 700),
      sheet(52, 130, WIDTH),
      sheet(78, 0, 830),
      { material: 'strata', d: between(rampart, (x) => base(x) + 1, 390, 570) },
      // Erstarrte Spalten früherer Ausbrüche
      { material: 'lava', d: conduit([232, HEIGHT], [226, 408], 9, 6) },
      { material: 'lava', d: conduit([742, HEIGHT], [750, 382], 9, 6) },
      { material: 'conduit', d: conduit([480, HEIGHT], [480, 322], 13, 9) },
      { material: 'conduit', d: between((x) => rampart(x) - 6, (x) => rampart(x) + 3, 476, 800) },
    ],
  };
}

function submarine() {
  const sea = 118;
  const top = (x) => 440 - 236 * cone(x, 480, 340, 1.5) + 24 * dent(x, 480, 18) + 2 * bumps(x);
  // Kissenlava: rundliche Wülste am Fuß und an den Flanken
  const pillows = Array.from({ length: 34 }, (_, i) => 150 + i * 20)
    .filter((x) => Math.abs(x - 480) > 60)
    .map((x, i) => ({ material: 'lava', d: ellipse(x, round(top(x) - 3), 13 + (i % 3) * 2, 9 + (i % 2) * 2) }));
  return {
    ground: groundBelow(top),
    parts: [
      { material: 'water', d: between(() => sea, top) },
      { material: 'lava', d: between(top, (x) => 460 - 60 * cone(x, 480, 340, 1.5), 140, 820) },
      ...pillows,
      { material: 'magma', d: ellipse(480, 570, 130, 34) },
      { material: 'conduit', d: conduit([480, 550], [480, top(480) - 4]) },
    ],
  };
}

/** Zeichenangaben je Bild; `flows` und `bedded` wie bei den Vorlagen der Detailseiten. */
export const TYPE_SECTIONS = {
  shield: { ...shield(), flows: 1, bedded: 1 },
  stratovolcano: { ...stratovolcano(), flows: 0, bedded: 1 },
  'cones-and-domes': { ...conesAndDomes(), flows: 0, bedded: 0 },
  caldera: { ...caldera(), flows: 0, bedded: 0 },
  fissures: { ...fissures(), flows: 1, bedded: 1 },
  submarine: { ...submarine(), flows: 0, bedded: 1 },
};
