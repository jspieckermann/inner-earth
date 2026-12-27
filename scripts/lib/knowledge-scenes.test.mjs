import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';
import { SCENES } from './knowledge-scenes.mjs';

describe('knowledge scenes', () => {
  it('names an existing folder of images for every scene', () => {
    for (const [name, { folder }] of Object.entries(SCENES)) {
      assert.ok(folder, name);
      assert.ok(existsSync(new URL(`../../public/images/knowledge/${folder}`, import.meta.url)), `${name}: ${folder}`);
    }
  });

  it('has written every picture that chapters show', () => {
    for (const [name, { folder, responsive }] of Object.entries(SCENES)) {
      if (!responsive) continue;
      for (const width of [800, 1600])
        assert.ok(existsSync(new URL(`../../public/images/knowledge/${folder}/${name}-${width}.webp`, import.meta.url)), `${name}-${width}`);
    }
  });
});
