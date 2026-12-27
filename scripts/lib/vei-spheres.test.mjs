import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BASELINE, SIZE, veiSpheres } from './vei-spheres.mjs';

describe('VEI spheres', () => {
  const spheres = veiSpheres();

  it('holds ten times the volume of the step before', () => {
    assert.deepEqual(spheres.map(({ vei }) => vei), [4, 5, 6, 7, 8]);
    spheres.slice(1).forEach(({ r }, i) => assert.ok(Math.abs((r / spheres[i].r) ** 3 - 10) < 1e-9));
  });

  it('fits into the picture without overlaps, all on the same ground', () => {
    let left = 0;
    for (const { x, y, r } of spheres) {
      assert.ok(x - r > left + 5);
      assert.ok(y - r > 0);
      assert.equal(y + r, BASELINE);
      left = x + r;
    }
    assert.ok(left < SIZE[0] - 5);
  });
});
