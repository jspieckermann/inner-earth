import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  arcPath,
  area,
  buildMapGeo,
  clip,
  clipLine,
  landPath,
  mainVolcanoCoordinates,
  mapModule,
  mapVolcanoIds,
  projection,
  simplify,
  spreadingArrows,
  subLine,
  teeth,
} from './detail-map.mjs';

const square = [
  [0, 0],
  [10, 0],
  [10, 10],
  [0, 10],
];

describe('clip', () => {
  it('cuts a polygon to the rectangle', () => {
    const clipped = clip(square, 5, -1, 20, 20);
    assert.ok(clipped.every(([x]) => x >= 5));
    assert.equal(area(clipped), 50);
  });

  it('drops polygons outside the rectangle', () => {
    assert.deepEqual(clip(square, 20, 20, 30, 30), []);
  });
});

describe('simplify', () => {
  it('removes points within the tolerance and keeps corners', () => {
    const points = [
      [0, 0],
      [5, 0.1],
      [10, 0],
      [10, 10],
    ];
    assert.deepEqual(simplify(points, 0.5), [
      [0, 0],
      [10, 0],
      [10, 10],
    ]);
  });

  it('keeps closed rings intact', () => {
    const ring = [...square, square[0]];
    assert.equal(simplify(ring, 0.5).length, 5);
  });
});

describe('teeth', () => {
  it('places a tooth every spacing, pointing to the upper plate', () => {
    const north = teeth(
      [
        [0, 100],
        [100, 100],
      ],
      'north',
    );
    assert.equal(north.match(/M/g).length, 3);
    assert.match(north, /L[\d.]+ 91Z/);
    const south = teeth(
      [
        [0, 100],
        [100, 100],
      ],
      'south',
    );
    assert.match(south, /L[\d.]+ 109Z/);
  });

  it('points each segment towards a point on the upper plate, also where the line turns', () => {
    const bent = teeth(
      [
        [0, 100],
        [50, 100],
        [50, 200],
      ],
      [0, 200],
    );
    assert.match(bent, /L26 109Z/);
    assert.match(bent, /L41 180Z/);
  });
});

describe('spreadingArrows', () => {
  const view = { width: 400, height: 300 };
  /** Endpunkte der Pfeilschäfte (jeweils das zweite Koordinatenpaar nach einem M ohne folgendes L…L). */
  const shafts = (d) => [...d.matchAll(/M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)M/g)].map((m) => m.slice(1).map(Number));

  it('draws pairs of arrows pointing away from a horizontal ridge on both sides', () => {
    const d = spreadingArrows(
      [
        [0, 150],
        [400, 150],
      ],
      view,
    );
    const all = shafts(d);
    assert.equal(all.length, 6);
    for (const [, y0, , y1] of all) {
      assert.ok(Math.abs(y1 - 150) > Math.abs(y0 - 150), 'tip is farther from the ridge than the start');
    }
    assert.equal(all.filter(([, , , y]) => y < 150).length, 3);
    assert.equal(all.filter(([, , , y]) => y > 150).length, 3);
  });

  it('uses two pairs on a short visible stretch and ignores the part outside the view', () => {
    const d = spreadingArrows(
      [
        [-300, 100],
        [-10, 100],
        [100, 100],
      ],
      view,
    );
    const all = shafts(d);
    assert.equal(all.length, 4);
    assert.ok(all.every(([x]) => x >= 0));
  });

  it('draws nothing when the ridge lies outside the view', () => {
    assert.equal(
      spreadingArrows(
        [
          [-100, -100],
          [-50, -50],
        ],
        view,
      ),
      '',
    );
  });
});

describe('subLine', () => {
  const bend = [
    [0, 0],
    [100, 0],
    [100, 100],
  ];

  it('cuts the line at the points nearest to from and to, also within a section', () => {
    assert.deepEqual(subLine(bend, [50, -10], [110, 50]), [
      [50, 0],
      [100, 0],
      [100, 50],
    ]);
  });

  it('keeps the direction of the line when from and to are swapped', () => {
    assert.deepEqual(subLine(bend, [110, 50], [50, -10]), subLine(bend, [50, -10], [110, 50]));
  });
});

describe('clipLine', () => {
  it('keeps a line inside the rectangle unchanged', () => {
    assert.equal(clipLine([[1, 1], [5, 5]], 0, 0, 10, 10), 'M1 1L5 5');
  });

  it('cuts a line at the edge and starts a new piece where it re-enters', () => {
    assert.equal(clipLine([[-5, 5], [5, 5], [5, 15], [8, 5]], 0, 0, 10, 10), 'M0 5L5 5L5 10M6.5 10L8 5');
  });

  it('returns nothing for a line outside the rectangle', () => {
    assert.equal(clipLine([[20, 20], [30, 30]], 0, 0, 10, 10), '');
  });
});

describe('arcPath', () => {
  it('keeps the order of the entry for an arc from north to south', () => {
    const d = arcPath([
      [10, 0],
      [12, 50],
      [9, 100],
    ]);
    assert.match(d, /^M9.4 -15C.* 10 0C.* 12 50C.* 9 100C/);
  });

  it('draws a smooth curve through all volcanoes, extended at both ends', () => {
    const d = arcPath([
      [0, 0],
      [10, 5],
      [20, 0],
    ]);
    assert.match(d, /^M-3 -1.5C/);
    assert.equal(d.match(/C/g).length, 4);
  });
});

const VOLCANO_DATA = {
  volcanoes: [
    { id: 'alpha', coordinates: [10.5, 40.5] },
    { id: 'beta', coordinates: [11.5, 40.2] },
  ],
};
const LAND = {
  features: [
    {
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [10, 40],
            [12, 40],
            [12, 41],
            [10, 41],
            [10, 40],
          ],
        ],
      },
    },
  ],
};
const PLATES = {
  boundaries: {
    features: [
      { geometry: { type: 'LineString', coordinates: [[9, 39.5], [13, 39.5]] } },
      { geometry: { type: 'LineString', coordinates: [[9, 41.5], [13, 41.5]] } },
    ],
  },
};
const MAP = { id: 'alpha', west: 9, east: 13, north: 42, width: 400, height: 300, refLat: 40.5 };

describe('mapVolcanoIds', () => {
  it('lists arc, further neighbours and the volcano itself without duplicates', () => {
    const known = new Set(['alpha', 'beta', 'gamma']);
    assert.deepEqual(mapVolcanoIds({ ...MAP, arc: ['beta', 'alpha'], volcanoes: ['gamma', 'beta'] }, known), [
      'beta',
      'alpha',
      'gamma',
    ]);
  });

  it('stops with the unknown id', () => {
    assert.throws(
      () => mapVolcanoIds({ ...MAP, arc: ['alpha', 'atlantis'] }, new Set(['alpha'])),
      /unbekannte Vulkan-Kennung atlantis/,
    );
  });

  it('stops when a required value is missing', () => {
    assert.throws(() => mapVolcanoIds({ ...MAP, width: undefined }, new Set(['alpha'])), /Karte alpha: width fehlt/);
    assert.throws(
      () => mapVolcanoIds({ ...MAP, subduction: { teethSide: 'north' } }, new Set(['alpha'])),
      /subduction.near fehlt/,
    );
  });

  it('stops when a ridge has no point to find it', () => {
    assert.throws(() => mapVolcanoIds({ ...MAP, spreading: {} }, new Set(['alpha'])), /spreading.near fehlt/);
    assert.throws(
      () => mapVolcanoIds({ ...MAP, spreading: { near: [11, 41.4], segment: { from: [9, 41.5] } } }, new Set(['alpha'])),
      /spreading.segment braucht from und to/,
    );
  });

  it('stops when a hotspot has no position or an empty track', () => {
    assert.throws(() => mapVolcanoIds({ ...MAP, hotspot: {} }, new Set(['alpha'])), /hotspot.at fehlt/);
    assert.throws(
      () => mapVolcanoIds({ ...MAP, hotspot: { at: [11, 41], track: [] } }, new Set(['alpha'])),
      /hotspot.track braucht mindestens einen älteren Punkt/,
    );
    assert.doesNotThrow(() => mapVolcanoIds({ ...MAP, hotspot: { at: [11, 41], track: [[10, 40.5]] } }, new Set(['alpha'])));
  });

  it('does not require the main volcano in the volcano data', () => {
    assert.deepEqual(mapVolcanoIds({ ...MAP, id: 'teide', volcanoes: ['alpha'] }, new Set(['alpha'])), ['alpha', 'teide']);
  });

  it('stops when the direction of the teeth is missing or misspelled', () => {
    for (const subduction of [{ near: [11, 39.4] }, { near: [11, 39.4], teethSide: 'nord' }]) {
      assert.throws(() => mapVolcanoIds({ ...MAP, subduction }, new Set(['alpha'])), /teethSide .* oder upperPlate fehlt/);
    }
    assert.doesNotThrow(() => mapVolcanoIds({ ...MAP, subduction: { near: [11, 39.4], upperPlate: [11, 40] } }, new Set(['alpha'])));
  });

  it('stops with the index when an entry of a list of subduction zones lacks its direction', () => {
    const subduction = [
      { near: [11, 39.4], teethSide: 'north' },
      { near: [11, 41.6] },
    ];
    assert.throws(
      () => mapVolcanoIds({ ...MAP, subduction }, new Set(['alpha'])),
      /Karte alpha: subduction\[1\]\.teethSide .* oder upperPlate fehlt/,
    );
  });
});

describe('mainVolcanoCoordinates', () => {
  const records = new Map([
    ['alpha', { id: 'alpha', gvp: 1, coordinates: [10.5, 40.5] }],
    ['tenerife', { id: 'tenerife', gvp: 383030, coordinates: [-16.641, 28.271] }],
  ]);
  const curated = [
    { id: 'teide', gvpNumber: 383030, coordinates: [-16.6, 28.3] },
    { id: 'laacher-see', gvpNumber: 210812, coordinates: [7.27, 50.41] },
  ];

  it('takes the volcano data under its own id', () => {
    assert.deepEqual(mainVolcanoCoordinates('alpha', records, curated), [10.5, 40.5]);
  });

  it('finds it under another id by the GVP number of the start selection', () => {
    assert.deepEqual(mainVolcanoCoordinates('teide', records, curated), [-16.641, 28.271]);
  });

  it('falls back to the start selection when the volcano data lack it', () => {
    assert.deepEqual(mainVolcanoCoordinates('laacher-see', records, curated), [7.27, 50.41]);
  });

  it('stops when no source knows it', () => {
    assert.throws(() => mainVolcanoCoordinates('atlantis', records, curated), /Karte atlantis: Hauptvulkan weder/);
  });
});

describe('landPath', () => {
  it('draws the coast in the pixels of the map', () => {
    assert.match(landPath(LAND, MAP, projection(MAP).project), /^M-?\d+ -?\d+L.*Z$/);
  });
});

describe('buildMapGeo', () => {
  const data = { plates: PLATES, volcanoData: VOLCANO_DATA };

  it('builds a map without subduction zone and arc', () => {
    const geo = buildMapGeo(MAP, data);
    assert.equal(geo.viewBox, '0 0 400 300');
    assert.equal(geo.subduction, undefined);
    assert.equal(geo.arc, undefined);
    assert.equal(geo.boundaries.match(/M/g).length, 2);
    assert.deepEqual(Object.keys(geo.volcanoes), ['alpha']);
    assert.equal(geo.land, undefined);
    assert.ok(geo.km100 > 0);
  });

  it('marks the nearest boundary as subduction zone and draws the arc', () => {
    const geo = buildMapGeo(
      { ...MAP, subduction: { near: [11, 39.4], teethSide: 'north' }, arc: ['alpha', 'beta'] },
      data,
    );
    assert.match(geo.subduction.line, /^M0 /);
    assert.ok(geo.subduction.teeth.length > 0);
    assert.equal(geo.boundaries.match(/M/g).length, 1);
    assert.match(geo.arc, /^M.*C/);
  });

  it('draws two trenches with opposite teeth in one line and one teeth path', () => {
    const south = { near: [11, 39.4], teethSide: 'north' };
    const north = { near: [11, 41.6], upperPlate: [11, 40.5] };
    const geo = buildMapGeo({ ...MAP, subduction: [south, north] }, data);
    const alone = (subduction) => buildMapGeo({ ...MAP, subduction }, data).subduction;
    assert.equal(geo.subduction.line, alone(south).line + alone(north).line);
    assert.equal(geo.subduction.teeth, alone(south).teeth + alone(north).teeth);
    assert.equal(geo.boundaries, '');
    const tips = (path) => [...path.matchAll(/L[\d.]+ ([\d.]+)Z/g)].map((m) => Number(m[1]));
    const [southY, northY] = [alone(south).line, alone(north).line].map((l) => Number(/^M[\d.]+ ([\d.]+)/.exec(l)[1]));
    assert.ok(tips(alone(south).teeth).length > 0 && tips(alone(north).teeth).length > 0);
    assert.ok(tips(alone(south).teeth).every((y) => y < southY), 'southern trench: teeth point north, to the island');
    assert.ok(tips(alone(north).teeth).every((y) => y > northY), 'northern trench: teeth point south, to the island');
  });

  it('stops when two subduction zones hit the same boundary', () => {
    const subduction = [
      { near: [10, 39.4], teethSide: 'north' },
      { near: [12, 39.6], teethSide: 'south' },
    ];
    assert.throws(
      () => buildMapGeo({ ...MAP, subduction }, data),
      /Karte alpha: subduction\[0\] und subduction\[1\] treffen dieselbe Plattengrenze/,
    );
  });

  it('marks the nearest boundary as ridge with arrows and leaves it out of the other boundaries', () => {
    const geo = buildMapGeo({ ...MAP, spreading: { near: [11, 41.4] } }, data);
    assert.match(geo.spreading.line, /^M0 /);
    assert.ok(geo.spreading.arrows.length > 0);
    assert.equal(geo.boundaries.match(/M/g).length, 1);
    assert.equal(geo.subduction, undefined);
  });

  it('limits the arrows to the segment of the ridge but draws the whole line', () => {
    const whole = buildMapGeo({ ...MAP, spreading: { near: [11, 41.4] } }, data);
    const part = buildMapGeo({ ...MAP, spreading: { near: [11, 41.4], segment: { from: [11, 41.5], to: [13, 41.5] } } }, data);
    assert.equal(part.spreading.line, whole.spreading.line);
    const xs = (d) => [...d.matchAll(/M([\d.-]+) /g)].map((m) => Number(m[1]));
    const middle = projection(MAP).project([11, 41.5])[0];
    assert.ok(xs(part.spreading.arrows).every((x) => x >= middle - 1));
    assert.ok(xs(whole.spreading.arrows).some((x) => x < middle - 1));
  });

  it('places a main volcano from the start selection under the id of the page', () => {
    const geo = buildMapGeo(
      { ...MAP, id: 'delta', volcanoes: ['alpha'] },
      { ...data, curated: [{ id: 'delta', gvpNumber: 9, coordinates: [12, 41] }] },
    );
    assert.deepEqual(Object.keys(geo.volcanoes), ['alpha', 'delta']);
    assert.ok(geo.volcanoes.delta[0] > geo.volcanoes.alpha[0]);
  });

  it('places a hotspot without track and leaves maps without hotspot unchanged', () => {
    const geo = buildMapGeo({ ...MAP, hotspot: { at: [11, 41] } }, data);
    assert.deepEqual(geo.hotspot, { at: projection(MAP).project([11, 41]).map((n) => Math.round(n * 10) / 10) });
    assert.equal(buildMapGeo(MAP, data).hotspot, undefined);
  });

  it('draws the track from the older volcanoes to the hotspot, cut at the edge of the map', () => {
    const geo = buildMapGeo({ ...MAP, hotspot: { at: [12, 41], track: [[7, 41], [10, 41]] } }, data);
    const [x, y] = geo.hotspot.at;
    assert.match(geo.hotspot.track, /^M0 /);
    assert.ok(geo.hotspot.track.endsWith(`L${x} ${y}`));
  });

  it('stops when the hotspot lies outside the map', () => {
    assert.throws(() => buildMapGeo({ ...MAP, hotspot: { at: [20, 41] } }, data), /Karte alpha: Hotspot 20, 41 liegt außerhalb/);
  });

  it('writes a module named after the volcano', () => {
    const module = mapModule('la-palma', { km100: 1 });
    assert.match(module, /export const LA_PALMA_MAP_GEO: PlateMapGeo = \{\n {2}km100: 1\n\};/);
  });
});
