import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { crossSectionHash, graphicProblems, mapHash, readLock, updateLock } from './detail-graphics.mjs';

const SECTION = {
  viewBox: '0 0 960 440',
  template: 'stratovolcano',
  ground: 'M0 300L960 300V440H0Z',
  parts: [{ id: 'magma', label: { de: 'Magmakammer' }, marker: [1, 2], shape: { material: 'magma', d: 'M1 1L2 2Z' } }],
};
const MAP = { id: 'fuji', west: 136, east: 142, north: 37, width: 640, height: 480, refLat: 35 };
const page = (section = SECTION, map = MAP) => ({
  id: 'fuji',
  hashes: { 'cross-section': crossSectionHash(section), map: mapHash(map) },
});
const LOCK = { fuji: page().hashes };
const present = () => true;

describe('graphicProblems', () => {
  it('accepts images whose data is unchanged', () => {
    assert.deepEqual(graphicProblems([page()], LOCK, present), []);
  });

  it('ignores texts and markers, which are not part of the image', () => {
    const parts = [{ ...SECTION.parts[0], label: { de: 'Anders' }, marker: [9, 9] }];
    assert.deepEqual(graphicProblems([page({ ...SECTION, parts })], LOCK, present), []);
  });

  it('names volcano and image when an outline, material, template or map extent changed', () => {
    const shape = (change) => ({ ...SECTION, parts: [{ ...SECTION.parts[0], shape: { ...SECTION.parts[0].shape, ...change } }] });
    for (const section of [shape({ d: 'M1 1L3 3Z' }), shape({ material: 'lava' }), shape({ layers: 'flat' }), { ...SECTION, template: 'caldera' }]) {
      assert.deepEqual(graphicProblems([page(section)], LOCK, present), ['fuji: Querschnitt ist veraltet']);
    }
    assert.deepEqual(graphicProblems([page(SECTION, { ...MAP, north: 38 })], LOCK, present), ['fuji: Mini-Karte ist veraltet']);
  });

  it('names volcano and image when a file or the entry is missing', () => {
    const withoutSmallMap = (file) => file !== 'public/images/volcanoes/fuji/map-640.webp';
    assert.deepEqual(graphicProblems([page()], LOCK, withoutSmallMap), ['fuji: Mini-Karte fehlt']);
    assert.deepEqual(graphicProblems([page()], {}, present), ['fuji: Querschnitt fehlt', 'fuji: Mini-Karte fehlt']);
  });
});

describe('updateLock', () => {
  it('keeps other entries and sorts by volcano', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'lock-'));
    const file = join(dir, 'lock.json');
    try {
      await updateLock('map', { fuji: 'a', agung: 'b' }, file);
      await updateLock('cross-section', { fuji: 'c' }, file);
      const lock = await readLock(file);
      assert.deepEqual(lock, { agung: { map: 'b' }, fuji: { map: 'a', 'cross-section': 'c' } });
      assert.deepEqual(Object.keys(lock), ['agung', 'fuji']);
    } finally {
      await rm(dir, { recursive: true });
    }
  });
});
