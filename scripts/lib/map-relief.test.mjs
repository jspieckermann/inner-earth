import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { projection } from './detail-map.mjs';
import { fillLake, lakeMask, limitBrightness, luminance, MAX_LUMINANCE, mercator, seaMask, shade, TILE, tilesFor, tileZoom, upsampleQuarter } from './map-relief.mjs';

const MAP = { west: 136, east: 142, north: 37.5, width: 640, height: 480, refLat: 35.6 };
const near = (actual, expected, tolerance = 1e-9) =>
  actual.forEach((v, i) => assert.ok(Math.abs(v - expected[i]) <= tolerance, `${actual} ≈ ${expected}`));

describe('projection of the relief', () => {
  it('turns pixels back into the coordinates that the lines on top use', () => {
    const { project, unproject } = projection(MAP);
    near(unproject([0, 0]), [136, 37.5]);
    near(unproject(project([138.73, 35.36])), [138.73, 35.36]);
  });

  it('finds places in the Web Mercator tiles', () => {
    near(mercator([0, 0], 1), [TILE, TILE]);
    near(mercator([-180, 85.0511287798], 3), [0, 0], 1e-4);
  });

  it('covers the whole extent with tiles that are fine enough, but not finer than zoom 9', () => {
    assert.equal(tileZoom(MAP, 1280), 8);
    assert.equal(tileZoom({ west: 10, east: 11 }, 1280), 9);
    const tiles = tilesFor(MAP, 8);
    for (const corner of [[136, 37.5], projection(MAP).unproject([640, 480])]) {
      const [x, y] = mercator(corner, 8).map((v) => Math.floor(v / TILE));
      assert.ok(tiles.some((tile) => tile.x === x && tile.y === y));
    }
  });
});

describe('seaMask', () => {
  // Links Meer, in der Mitte ein Rücken, rechts eine Senke unter null im Landesinneren
  const elevation = [-50, -20, 300, -120, 400, -60, 10, 300, -120, 400];
  const land = [0, 1, 1, 1, 1, 0, 1, 1, 1, 1];

  const colors = [[10, 30, 80], [90, 110, 60]];
  const colorAt = (i) => colors[i === 6 ? 1 : 0];

  it('keeps a depression below sea level as land and follows the sea up to the relief', () => {
    assert.deepEqual([...seaMask(elevation, land, 5, colorAt)], [1, 1, 0, 0, 0, 1, 0, 0, 0, 0]);
  });

  it('keeps diked lowland behind the coast dry, unless the satellite image shows water', () => {
    assert.deepEqual([...seaMask([-9, -4, -4], [0, 1, 1], 3, (i) => colors[i])], [1, 0, 0]);
    assert.deepEqual([...seaMask([-9, -4, -4], [0, 1, 1], 3, () => colors[0])], [1, 1, 1]);
  });

  it('keeps everything inside the coastline as land where ice hides the ground', () => {
    assert.deepEqual([...seaMask(elevation, land, 5, colorAt, true)], [1, 0, 0, 0, 0, 1, 0, 0, 0, 0]);
  });
});

describe('upsampleQuarter', () => {
  it('stretches one quarter of a tile over a whole one', () => {
    const tile = Float32Array.from({ length: TILE * TILE }, (_, i) => i % TILE);
    const east = upsampleQuarter(tile, 1, 0);
    assert.ok(Math.abs(east[0] - (TILE / 2 - 0.25)) < 0.01);
    assert.equal(east[TILE - 1], TILE - 1);
  });
});

describe('lakeMask', () => {
  it('finds blue areas inland, but not the blurred blue along the coast', () => {
    const [blue, green] = [
      [20, 40, 90],
      [60, 80, 40],
    ];
    const colors = [blue, blue, green, blue, blue, green];
    assert.deepEqual([...lakeMask((i) => colors[i], [1, 0, 0, 0, 0, 0], 6)], [0, 0, 0, 1, 1, 0]);
  });
});

describe('fillLake', () => {
  it('fills the level area around a point, but neither slopes nor separate areas of the same height', () => {
    const lakes = new Uint8Array(8);
    fillLake(lakes, [548, 549, 560, 548, 548, 547, 560, 548], 4, 0);
    assert.deepEqual([...lakes], [1, 1, 0, 0, 1, 1, 0, 0]);
  });
});

describe('brightness', () => {
  it('leaves dark colours alone and dims bright ones without changing their order', () => {
    assert.deepEqual(limitBrightness([40, 60, 30]), [40, 60, 30]);
    assert.ok(luminance(limitBrightness([255, 255, 255])) > luminance(limitBrightness([200, 200, 200])));
  });

  it('never exceeds the limit that light lines need, not even on sunlit snow, desert or shallow sea', () => {
    const slopes = [-1, -0.2, 0, 0.2, 1].flatMap((x) => [-1, 0, 1].map((y) => [x, y]));
    for (const slope of slopes) {
      for (const point of [
        { elevation: 5000, color: [255, 255, 255], sea: false },
        { elevation: 200, color: [240, 215, 170], sea: false },
        { elevation: 100, color: [0, 0, 0], sea: false, ice: true },
        { elevation: -1, color: [0, 0, 0], sea: true },
      ]) {
        assert.ok(luminance(shade({ lake: false, slope, ...point })) < MAX_LUMINANCE);
      }
    }
  });

  it('gives light lines at least 3:1 on the brightest spot', () => {
    assert.ok((luminance([0xe6, 0xdd, 0xd0]) + 0.05) / (MAX_LUMINANCE + 0.05) >= 3);
  });
});
