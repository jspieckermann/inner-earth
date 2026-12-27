import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { mapHeight, overlay, project, projectLine } from './plate-map.mjs';

describe('plate map projection', () => {
  it('starts at 30° W and keeps the Pacific in one piece', () => {
    assert.deepEqual(project([-30, 75], 360), [0, 0]);
    assert.deepEqual(project([0, 0], 360), [30, 75]);
    assert.deepEqual(project([180, 0], 360), project([-180, 0], 360));
    assert.ok(project([179, 0], 360)[0] < project([-179, 0], 360)[0]);
    assert.equal(mapHeight(1600), 653);
  });

  it('shows Iceland near the left edge', () => {
    const [x, y] = project([-19, 65], 1600);
    assert.ok(x > 40 && x < 60 && y > 0);
  });

  it('keeps a line across the date line together', () => {
    assert.equal(projectLine([[179, 0], [-179, 0]], 360).length, 1);
  });

  it('splits a line at the edge of the picture, in both directions', () => {
    assert.deepEqual(projectLine([[-32, 10], [-28, 20]], 360), [
      [[358, 65], [360, 60]],
      [[0, 60], [2, 55]],
    ]);
    assert.deepEqual(projectLine([[-28, 20], [-32, 10]], 360), [
      [[2, 55], [0, 60]],
      [[360, 60], [358, 65]],
    ]);
    // Punkt genau auf dem Rand
    for (const part of projectLine([[-31, 0], [-30, 0], [-29, 0]], 360)) for (const [x] of part) assert.ok(Number.isFinite(x));
  });

  it('draws every boundary and volcano', () => {
    const svg = overlay([[[0, 0], [10, 0]]], [[5, 5], [6, 6]], 800);
    assert.equal(svg.match(/<circle/g).length, 2);
    assert.match(svg, /M66\.7 166\.7L88\.9 166\.7/);
  });
});
