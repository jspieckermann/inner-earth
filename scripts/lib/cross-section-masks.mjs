/**
 * Läuft im Playwright-Browser: macht aus den Umrissen eines Querschnitts die Texturen der Szene
 * (`cross-section-scene.mjs`) und zeichnet sie. Erwartet `drawScene` als globale Funktion; darf sonst nichts aus diesem
 * Modul verwenden.
 *
 * @param section `{ size: [Breite, Höhe], ground, parts: [{ material, d, layers }], bedding }`, Teile von hinten nach vorn;
 * `bedding` nennt den Linienzug, dem die Schichten des Geländes folgen (Standard: seine Oberfläche)
 */
export async function drawCrossSection({ section, width, ...options }) {
  const { size, ground, parts, bedding } = section;
  const scale = width / size[0];
  const height = Math.round(size[1] * scale);

  /** Zeichnet auf eine Fläche von `w` Punkten Breite und liefert deren Farbwerte. */
  const paint = (w, h, draw) => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.scale(w / size[0], w / size[0]);
    draw(context);
    return context.getImageData(0, 0, w, h).data;
  };
  const fill = (paths) => (context) => paths.forEach((d) => context.fill(new Path2D(d)));
  const of = (...materials) => parts.filter((part) => materials.includes(part.material)).map((part) => part.d);
  const outlines = (material, line) => (context) => {
    // Spätere Teile verdecken Tönung und Grenze der früheren
    for (const part of parts.filter((p) => material.includes(p.material))) {
      const path = new Path2D(part.d);
      line(context, path, part);
    }
  };

  // Tönung wechselt von Teil zu Teil desselben Materials, damit Nachbarn sich unterscheiden
  const TONES = [1, 0, 0.55, 0.25, 0.8];
  const seen = {};
  const tones = new Map(parts.map((part) => [part, TONES[(seen[part.material] = (seen[part.material] ?? -1) + 1) % TONES.length]]));
  const solids = ['strata', 'lava'];
  const tone = paint(width, height, outlines(solids, (context, path, part) => {
    const value = Math.round(tones.get(part) * 255);
    context.fillStyle = `rgb(${value},0,0)`;
    context.fill(path);
  }));
  const edge = paint(width, height, outlines(solids, (context, path) => {
    context.fillStyle = '#000';
    context.fill(path);
    context.strokeStyle = '#f00';
    context.lineWidth = 2.4;
    context.stroke(path);
  }));
  const iceEdge = paint(width, height, outlines(['ice'], (context, path) => {
    context.strokeStyle = '#fff';
    context.lineWidth = 2.2;
    context.stroke(path);
  }));
  const conduitEdge = paint(width, height, outlines(['conduit'], (context, path) => {
    context.lineWidth = 2.2;
    context.stroke(path);
  }));
  const mask = (paths) => paint(width, height, fill(paths));
  const pack = (channels) => {
    const out = new Uint8Array(width * height * 4);
    channels.forEach(([source, offset], k) => {
      for (let i = 0; i < width * height; i++) out[i * 4 + k] = source[i * 4 + offset];
    });
    return out;
  };
  const alpha = (paths) => [mask(paths), 3];

  // Euklidische Abstände (Felzenszwalb und Huttenlocher) in Einheiten des viewBox
  const [w, h] = size;
  const distanceTo = (reached) => {
    const far = 1e9;
    const grid = Float64Array.from({ length: w * h }, (_, i) => (reached(i) ? 0 : far));
    const pass = (n, get, set) => {
      const f = Float64Array.from({ length: n }, (_, i) => get(i));
      const v = new Int32Array(n);
      const z = new Float64Array(n + 1);
      let k = 0;
      [z[0], z[1]] = [-far, far];
      for (let q = 1; q < n; q++) {
        let s;
        do {
          const r = v[k];
          s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r);
        } while (s <= z[k] && --k > -1);
        k++;
        v[k] = q;
        z[k] = s;
        z[k + 1] = far;
      }
      k = 0;
      for (let q = 0; q < n; q++) {
        while (z[k + 1] < q) k++;
        set(q, (q - v[k]) ** 2 + f[v[k]]);
      }
    };
    for (let x = 0; x < w; x++) pass(h, (y) => grid[y * w + x], (y, value) => (grid[y * w + x] = value));
    for (let y = 0; y < h; y++) pass(w, (x) => grid[y * w + x], (x, value) => (grid[y * w + x] = value));
    return grid;
  };
  const distance = (paths, outside) => {
    const covered = paint(w, h, fill(paths));
    return distanceTo((i) => covered[i * 4 + 3] > 127 === outside);
  };

  /** Oberkante eines Teils je Spalte; neben dem Teil und in seinen Lücken geht sie geradlinig weiter. */
  const upperEdge = (covered) =>
    alongPoints(Array.from({ length: w }, (_, x) => x).flatMap((x) => {
      for (let y = 0; y < h; y++) if (covered[(y * w + x) * 4 + 3] > 127) return [[x, y]];
      return [];
    }));
  /** Linienzug als Höhe je Spalte, außerhalb waagrecht verlängert. */
  function alongPoints(points) {
    return Float64Array.from({ length: w }, (_, x) => {
      const next = points.findIndex(([px]) => px >= x);
      if (next <= 0) return (points.at(next) ?? [0, 0])[1];
      const [[x0, y0], [x1, y1]] = [points[next - 1], points[next]];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    });
  }
  /** Lage jedes Punkts quer zu den Schichten: Abstand unter der Fläche, der sie folgen (darüber negativ). */
  const layerField = (layers, covered) => {
    if (layers === 'flat') return (i) => Math.floor(i / w);
    const numbers = layers?.match(/-?[\d.]+/g).map(Number);
    const line = numbers
      ? alongPoints(numbers.flatMap((x, k) => (k % 2 === 0 ? [[x, numbers[k + 1]]] : [])))
      : upperEdge(covered);
    const above = (i) => Math.floor(i / w) < line[i % w];
    const [down, up] = [distanceTo(above), distanceTo((i) => !above(i))];
    return (i) => Math.sqrt(down[i]) - Math.sqrt(up[i]);
  };
  // r: Lage im jeweils vordersten Teil. Ein schmaler Rand um jeden Teil gehört mit dazu, damit seine Kante sauber bleibt
  const beds = new Float32Array(w * h * 4);
  const owned = new Uint8Array(w * h);
  for (const part of parts.filter((p) => solids.includes(p.material))) {
    const path = new Path2D(part.d);
    const covered = paint(w, h, (context) => context.fill(path));
    const rim = paint(w, h, (context) => {
      context.lineWidth = 4;
      context.stroke(path);
    });
    const field = layerField(part.layers, covered);
    for (let i = 0; i < w * h; i++) {
      const inside = covered[i * 4 + 3] > 127;
      if (!inside && (owned[i] || !rim[i * 4 + 3])) continue;
      beds[i * 4] = field(i);
      if (inside) owned[i] = 1;
    }
  }

  const underGround = distance([ground], false);
  // g: Tiefe unter der eigenen Oberfläche des Geländes, damit angrenzende Gipfel seine Schichten nicht verbiegen
  const groundBeds = bedding ? layerField(bedding) : (i) => Math.sqrt(underGround[i]);
  for (let i = 0; i < w * h; i++) beds[i * 4 + 1] = Math.min(1000, groundBeds(i));
  const underParts = distance([ground, ...of('strata', 'lava')], false);
  const waterDepth = new Float64Array(w * h);
  const water = paint(w, h, fill(of('water')));
  for (let i = 0; i < w * h; i++) if (water[i * 4 + 3] > 127) waterDepth[i] = 1 + (waterDepth[i - w] ?? 0);
  const insideMagma = distance(of('magma'), false);
  const root = (field) => (i) => Math.min(1000, Math.sqrt(field[i]));
  const fields = [
    root(underParts),
    root(distance(of('magma'), true)),
    root(distance(of('conduit'), true)),
    (i) => (waterDepth[i] > 0 ? waterDepth[i] : root(insideMagma)(i)),
  ];
  const dists = new Float32Array(w * h * 4);
  fields.forEach((field, k) => {
    for (let i = 0; i < w * h; i++) dists[i * 4 + k] = field(i);
  });

  const image = (name, data) => ({ name, data, width, height });
  return globalThis.drawScene({
    ...options,
    size,
    width,
    textures: [
      image('rockMask', pack([alpha([ground]), [tone, 0], [edge, 0], [iceEdge, 3]])),
      image('hotMask', pack([alpha(of('magma')), alpha(of('water')), alpha(of('strata')), alpha(of('lava'))])),
      image('topMask', pack([alpha(of('ice')), alpha(of('conduit')), [conduitEdge, 3]])),
      { name: 'dists', data: dists, width: w, height: h },
      { name: 'beds', data: beds, width: w, height: h },
    ],
  });
}
