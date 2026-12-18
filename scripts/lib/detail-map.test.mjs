import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { arcPath, area, buildMapGeo, clip, mapModule, mapVolcanoIds, simplify, teeth } from './detail-map.mjs';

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

describe('arcPath', () => {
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

  it('stops when the direction of the teeth is missing or misspelled', () => {
    for (const subduction of [{ near: [11, 39.4] }, { near: [11, 39.4], teethSide: 'nord' }]) {
      assert.throws(() => mapVolcanoIds({ ...MAP, subduction }, new Set(['alpha'])), /teethSide .* oder upperPlate fehlt/);
    }
    assert.doesNotThrow(() => mapVolcanoIds({ ...MAP, subduction: { near: [11, 39.4], upperPlate: [11, 40] } }, new Set(['alpha'])));
  });
});

describe('buildMapGeo', () => {
  const data = { land: LAND, plates: PLATES, volcanoData: VOLCANO_DATA };

  it('builds a map without subduction zone and arc', () => {
    const geo = buildMapGeo(MAP, data);
    assert.equal(geo.viewBox, '0 0 400 300');
    assert.equal(geo.subduction, undefined);
    assert.equal(geo.arc, undefined);
    assert.equal(geo.boundaries.match(/M/g).length, 2);
    assert.deepEqual(Object.keys(geo.volcanoes), ['alpha']);
    assert.match(geo.land, /^M.*Z$/);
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

  it('writes a module named after the volcano', () => {
    const module = mapModule('la-palma', { km100: 1 });
    assert.match(module, /export const LA_PALMA_MAP_GEO: PlateMapGeo = \{\n {2}km100: 1\n\};/);
  });
});
