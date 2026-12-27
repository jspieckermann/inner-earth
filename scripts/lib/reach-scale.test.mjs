import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { HAZARDS_GRAPHICS } from '../../src/app/features/knowledge/graphics/hazards-graphics.ts';
import { BARS, MAX_KM, REACH, reachBars, reachX, SIZE } from './reach-scale.mjs';

const { labels, viewBox } = HAZARDS_GRAPHICS.reach;

describe('reach of the hazards', () => {
  it('places every tenfold distance one equal step further right', () => {
    const steps = [1, 10, 100, MAX_KM].map(reachX);
    const gap = steps[1] - steps[0];
    steps.slice(1).forEach((x, i) => assert.ok(Math.abs(x - steps[i] - gap) < 1e-9));
    assert.ok(steps[0] > 0 && steps[3] < SIZE[0]);
  });

  it('draws longer bars for hazards that reach further, ash beyond the scale', () => {
    const ends = reachBars().map(([, , right]) => right);
    assert.deepEqual(ends, [...ends].sort((a, b) => a - b));
    REACH.slice(0, 3).forEach(({ km }, i) => assert.equal(ends[i], reachX(km)));
    assert.equal(ends[3], SIZE[0]);
  });

  it('is labelled in the component with the same distances and axis', () => {
    assert.deepEqual([...viewBox], SIZE);
    const bars = labels.slice(0, REACH.length);
    REACH.forEach(({ km }, i) => {
      const { y, text } = bars[i];
      assert.ok(y < BARS.top + i * BARS.step && y > BARS.top + (i - 1) * BARS.step + BARS.thickness, text.de);
      if (Number.isFinite(km)) for (const words of [text.de, text.en]) assert.match(words, new RegExp(`\\b${km} km$`));
    });
    labels.slice(REACH.length).forEach(({ x, text }) => {
      assert.equal(x, Math.round(reachX(Number.parseInt(text.en.replace(',', ''), 10))), text.en);
    });
  });
});
