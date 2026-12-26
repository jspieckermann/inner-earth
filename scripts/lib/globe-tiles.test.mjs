import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, it } from 'node:test';
import sharp from 'sharp';
import { uncreditedSources } from './elevation-tiles.mjs';
import {
  areaWeight, exaggerationAt, GLOBE, GLOBE_MAX_LUMINANCE, globeColor, globeHash, globeProblems, globeTiles, jumpLimit, latitudeAt, LOCK_FILE, MAX_TILE_BYTES,
  MAX_TOTAL_BYTES, SURFACE, surfaceAt, TILE_FOLDER, tileFile, withoutJump,
} from './globe-tiles.mjs';
import { luminance, mercator, TILE } from './map-relief.mjs';

const LAND = { elevation: 500, slope: [0, 0], color: [90, 110, 60], sea: false, lake: false, shelf: false };
const SEA = { ...LAND, elevation: -4000, sea: true };
const at = (lon, lat, zoom = 5) => ({ lon, lat, zoom });
const isBlue = ([r, , b]) => b > r * 1.25;

describe('tile grid of the globe', () => {
  it('covers the world on every zoom level', () => {
    assert.equal(globeTiles(0).length, 1);
    assert.equal(globeTiles().length, 1365);
    assert.equal(new Set(globeTiles().map((tile) => tileFile(...tile))).size, 1365);
    assert.equal(tileFile(3, 1, 2), `${TILE_FOLDER}/3/1/2.webp`);
  });

  it('uses the same limits as the map', () => {
    const style = readFileSync('src/app/features/map/map-style.ts', 'utf8');
    const value = (name) => Number(style.match(new RegExp(`export const ${name} = ([\\d.]+);`))?.[1]);
    assert.equal(value('RELIEF_MAX_LUMINANCE'), GLOBE_MAX_LUMINANCE);
    assert.equal(value('RELIEF_MAX_ZOOM'), GLOBE.maxZoom);
  });

  it('tells sea, land, lakes and shelf ice apart', () => {
    const place = { lake: false, land: false, shelf: false, lat: 10 };
    assert.equal(surfaceAt(place), SURFACE.sea);
    assert.equal(surfaceAt({ ...place, land: true }), SURFACE.land);
    assert.equal(surfaceAt({ ...place, land: true, lake: true }), SURFACE.lake);
    assert.equal(surfaceAt({ ...place, shelf: true, lat: -70 }), SURFACE.shelf);
    // Lücken zwischen Küste und Schelfeis
    assert.equal(surfaceAt({ ...place, lat: -80 }), SURFACE.shelf);
  });

  it('knows the latitude of a pixel row as the counterpart of the map projection', () => {
    const world = 4 * TILE;
    for (const lat of [80, 12.5, -45]) assert.ok(Math.abs(latitudeAt(mercator([0, lat], 2)[1], world) - lat) < 1e-9);
  });
});

describe('colour of a place on the globe', () => {
  it('shows one single colour at each end of the map, because the last row is stretched to the pole', () => {
    for (const lat of [84.9, -84.9]) {
      const colors = [LAND, SEA, { ...LAND, slope: [0.4, -0.2] }].map((point) => globeColor(point, at(10, lat)).map(Math.round));
      assert.deepEqual(colors[1], colors[0]);
      assert.deepEqual(colors[2], colors[0]);
    }
    assert.ok(isBlue(globeColor(SEA, at(10, 84.9))));
    assert.notDeepEqual(globeColor(LAND, at(10, 82)), globeColor(SEA, at(10, 82)));
  });

  it('blends towards the pole without a step', () => {
    const row = (lat) => luminance(globeColor(LAND, at(10, lat)));
    for (let lat = 82.9; lat < 84.7; lat += 0.05) assert.ok(Math.abs(row(lat + 0.05) - row(lat)) < 0.01);
  });

  it('shows land below sea level as land and shallow places outside the coastline as sea', () => {
    assert.ok(!isBlue(globeColor({ ...LAND, elevation: -120 }, at(40.5, 12))));
    assert.ok(isBlue(globeColor({ ...SEA, elevation: 30 }, at(5, 54))));
  });

  it('shows Antarctica and the glaciers of the north as ice', () => {
    const antarctica = globeColor(LAND, at(0, -75));
    assert.ok(Math.max(...antarctica) - Math.min(...antarctica) < 30);
    assert.deepEqual(globeColor({ ...LAND, ice: true }, at(-40, 72)), antarctica);
  });

  it('does not paint snowy arctic coasts green', () => {
    const [r, g, b] = globeColor({ ...LAND, elevation: 50, color: [60, 80, 110] }, at(30, 80));
    assert.ok(g - r < 8 && g - b < 15, `${[r, g, b]}`);
  });

  it('shows the dried-up basin of the Aral Sea as desert', () => {
    const [r, g] = globeColor({ ...LAND, elevation: 30, color: [70, 150, 60] }, at(60, 45));
    assert.ok(r > g);
  });

  it('darkens the sea further down to the deepest trenches', () => {
    const depth = (elevation) => luminance(globeColor({ ...SEA, elevation }, at(142, 11)));
    assert.ok(depth(-3000) > depth(-6000) && depth(-6000) > depth(-8000) && depth(-8000) > depth(-10500));
  });

  it('draws the Caspian Sea as smooth as a lake, without the faulty depths of the source', () => {
    const flat = globeColor({ ...SEA, sea: false, lake: true }, at(51, 42));
    assert.deepEqual(globeColor({ ...SEA, elevation: -900, slope: [0.3, 0.1] }, at(51, 42)), flat);
  });

  it('replaces remaining clouds, fading out towards the edge of the area', () => {
    const cloud = { ...LAND, color: [220, 222, 225] };
    const [inside, outside] = [globeColor(cloud, at(-79, -1)), globeColor(cloud, at(-60, -1))];
    assert.ok(luminance(inside) < luminance(outside));
    assert.equal(areaWeight([[0, 0, 10, 10]], 5, 5), 1);
    assert.equal(areaWeight([[0, 0, 10, 10]], 0.75, 5), 0.5);
    assert.equal(areaWeight([[0, 0, 10, 10]], -1, 5), 0);
  });

  it('never gets brighter than the limit that texts and lines on the map rely on', () => {
    const slopes = [[0, 0], [2, 2], [-2, -2], [0.2, 0.3]];
    for (const slope of slopes) {
      for (const point of [LAND, SEA, { ...LAND, shelf: true }, { ...LAND, lake: true }, { ...LAND, elevation: 5000, color: [255, 255, 255] }, { ...SEA, elevation: -1 }]) {
        for (const lat of [0, 70, -75, 84]) {
          assert.ok(luminance(globeColor({ ...point, slope }, at(30, lat))) < GLOBE_MAX_LUMINANCE);
        }
      }
    }
  });

  it('exaggerates the relief more from further away', () => {
    assert.equal(exaggerationAt(GLOBE.maxZoom), GLOBE.exaggeration);
    assert.ok(exaggerationAt(1) > exaggerationAt(2));
  });
});

describe('elevation sources', () => {
  it('ignores jumps between two sources near the poles, but keeps real slopes', () => {
    assert.equal(withoutJump(1973, 829, 300), 1973);
    assert.equal(withoutJump(1973, 1900, 300), 1900);
    assert.equal(jumpLimit({ lat: 75, metres: 1000, seam: true }), 300);
    assert.equal(jumpLimit({ lat: -80, metres: 400, seam: false }), 250);
    assert.equal(jumpLimit({ lat: -80, metres: 2000, seam: false }), 600);
    assert.equal(jumpLimit({ lat: -20, metres: 400, seam: true }), Infinity);
  });

  it('finds sources that the app does not name', () => {
    assert.deepEqual(uncreditedSources('etopo1/a.tif, gmted/b.tif', ['etopo1', 'gmted']), []);
    assert.deepEqual(uncreditedSources('etopo1/a.tif, srtm/b.tif, srtm/c.tif', ['etopo1']), ['srtm']);
    assert.deepEqual(uncreditedSources('', ['etopo1']), ['']);
  });
});

describe('stored tiles of the globe', () => {
  it('are complete and drawn with the current settings', () => {
    assert.deepEqual(globeProblems(JSON.parse(readFileSync(LOCK_FILE, 'utf8')), existsSync), []);
  });

  it('reports missing tiles and changed settings', () => {
    const lock = { hash: globeHash() };
    assert.deepEqual(globeProblems(lock, () => true), []);
    assert.deepEqual(globeProblems({ hash: 'alt' }, () => true), ['Weltkugel: Kacheln sind veraltet']);
    assert.deepEqual(globeProblems(undefined, () => true), ['Weltkugel: Kacheln sind veraltet']);
    assert.deepEqual(globeProblems(lock, (file) => file !== tileFile(5, 3, 4)), ['Weltkugel: 1 Kacheln fehlen, z. B. 5/3/4']);
  });

  it('are small enough and there are no others', () => {
    const files = readdirSync(TILE_FOLDER, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
    assert.equal(files.length, globeTiles().length);
    const sizes = globeTiles().map((tile) => statSync(tileFile(...tile)).size);
    assert.ok(Math.max(...sizes) <= MAX_TILE_BYTES);
    assert.ok(sizes.reduce((a, b) => a + b, 0) <= MAX_TOTAL_BYTES);
  });

  it('are nowhere brighter than the limit', async () => {
    // Auf ein Viertel gemittelt: Ein Bereich von 4 Bildpunkten zählt, einzelne Punkte aus der Bildkompression nicht
    const queue = globeTiles();
    let brightest = 0;
    await Promise.all(
      Array.from({ length: 8 }, async () => {
        for (let tile = queue.pop(); tile; tile = queue.pop()) {
          const data = await sharp(tileFile(...tile)).removeAlpha().resize(GLOBE.size / 4, GLOBE.size / 4, { kernel: 'cubic' }).raw().toBuffer();
          // Nur helle Punkte genau rechnen
          for (let i = 0; i < data.length; i += 3) if (data[i] + data[i + 1] + data[i + 2] > 260) brightest = Math.max(brightest, luminance(data.subarray(i, i + 3)));
        }
      }),
    );
    assert.ok(brightest <= GLOBE_MAX_LUMINANCE, `hellste Stelle ${brightest.toFixed(3)}`);
  });
});
