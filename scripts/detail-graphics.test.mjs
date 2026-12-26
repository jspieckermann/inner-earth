// Prüft die ausgelieferten Bilder aller fertigen Detailseiten; braucht weder Netz noch Browser.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import sharp from 'sharp';
import { DETAIL_MAPS } from './detail-maps.config.mjs';
import { loadDetailContents } from './lib/detail-content.mjs';
import { crossSectionHash, graphicProblems, imageFile, mapHash, readLock } from './lib/detail-graphics.mjs';
import { graticule, projection } from './lib/detail-map.mjs';
import { luminance, MAX_LUMINANCE } from './lib/map-relief.mjs';

const contents = await loadDetailContents();
const mapOf = (id) => DETAIL_MAPS.find((map) => map.id === id);

describe('images of the detail pages', () => {
  it('exist for every page and match its data (sonst render-cross-sections.mjs bzw. render-map-relief.mjs aufrufen)', async () => {
    const pages = contents.map(({ id, structure }) => {
      const map = mapOf(id);
      return { id, hashes: { 'cross-section': crossSectionHash(structure), map: map && mapHash(map) } };
    });
    assert.deepEqual(graphicProblems(pages, await readLock()), []);
  });

  it('share their extent with the lines on top (sonst prepare-detail-maps.mjs aufrufen)', () => {
    // Gradnetz und viewBox hängen nur vom Ausschnitt ab und verraten Kartendaten aus einem alten Ausschnitt
    const outdated = contents.filter(({ id, formation }) => {
      const map = mapOf(id);
      const { viewBox, graticule: lines } = formation.map.geo;
      return viewBox !== `0 0 ${map.width} ${map.height}` || lines !== graticule(map, projection(map).project);
    });
    assert.deepEqual(outdated.map(({ id }) => id), []);
  });

  it('keep every area of the reliefs dark enough for the lines on top', async () => {
    const tooBright = [];
    for (const { id } of contents) {
      // Mittel über Felder von 4 × 4 Punkten: Einzelne hellere Punkte der Bildkompression stören nicht
      const { data, info } = await sharp(imageFile(id, 'map', 640)).resize(160, null, { kernel: 'cubic' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      for (let i = 0; i < data.length; i += info.channels) {
        if (luminance([data[i], data[i + 1], data[i + 2]]) > MAX_LUMINANCE) {
          tooBright.push(id);
          break;
        }
      }
    }
    assert.deepEqual(tooBright, []);
  });
});
