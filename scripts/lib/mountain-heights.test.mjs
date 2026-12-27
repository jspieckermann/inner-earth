import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { VOLCANOES_AND_US_GRAPHICS } from '../../src/app/features/knowledge/graphics/volcanoes-and-us-graphics.ts';
import { BASELINE, MOUNTAINS, SIZE, summit } from './mountain-heights.mjs';

const { labels, viewBox } = VOLCANOES_AND_US_GRAPHICS['olympus-mons'];

describe('Olympus Mons and Mount Everest', () => {
  it('stand at the same height scale and fit into the picture', () => {
    const unitsPerKm = (id) => (BASELINE - summit(id)[1]) / MOUNTAINS[id].km;
    assert.ok(Math.abs(unitsPerKm('olympus') - unitsPerKm('everest')) < 1e-9);
    assert.ok(summit('olympus')[1] > 50);
  });

  it('are labelled with their heights above their summits', () => {
    assert.deepEqual([...viewBox], SIZE);
    const label = (x, words) => labels.find((l) => l.x === x && l.text.en.includes(words));
    assert.equal(label(MOUNTAINS.olympus.x, 'km').text.de, `rund ${Math.round(MOUNTAINS.olympus.km)} km`);
    assert.ok(Math.abs(Number.parseFloat(label(MOUNTAINS.everest.x, 'km').text.en) - MOUNTAINS.everest.km) <= 0.051);
    for (const id of ['olympus', 'everest']) assert.ok(label(MOUNTAINS[id].x, 'km').y < summit(id)[1]);
  });
});
