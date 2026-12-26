import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bounds, overlap, polygons, withSmallIslands } from './polygons.mjs';

const square = (west, south, size) => [[[west, south], [west + size, south], [west + size, south + size], [west, south + size], [west, south]]];

describe('polygons', () => {
  it('reads simple and multiple polygons and skips empty features', () => {
    const features = [
      { geometry: { type: 'Polygon', coordinates: square(0, 0, 1) } },
      { geometry: null },
      { geometry: { type: 'MultiPolygon', coordinates: [square(5, 5, 1), square(9, 9, 1)] } },
    ];
    assert.deepEqual(polygons({ features }), [square(0, 0, 1), square(5, 5, 1), square(9, 9, 1)]);
  });

  it('knows extents and whether they touch', () => {
    assert.deepEqual(bounds(square(-3, 2, 4)[0]), [-3, 2, 1, 6]);
    assert.ok(overlap([0, 0, 2, 2], [1, 1, 3, 3]));
    assert.ok(!overlap([0, 0, 2, 2], [3, 0, 4, 2]));
  });
});

describe('withSmallIslands', () => {
  const mainland = square(0, 0, 20);

  it('adds small islands that the coarse land does not know', () => {
    const island = square(25, 5, 0.2);
    assert.deepEqual(withSmallIslands([mainland], [island]), [mainland, island]);
  });

  it('adds an island in a bay, although it lies within the extent of the mainland', () => {
    const bay = [[[0, 0], [20, 0], [20, 20], [10, 5.5], [0, 20], [0, 0]]];
    const island = square(10, 15, 0.2);
    assert.deepEqual(withSmallIslands([bay], [island]), [bay, island]);
  });

  it('leaves out parts of the mainland, islands it already has and large areas', () => {
    const known = square(30, 5, 0.3);
    const others = [square(5, 5, 0.2), square(30.05, 5.05, 0.3), square(40, 5, 3)];
    assert.deepEqual(withSmallIslands([mainland, known], others), [mainland, known]);
  });
});
