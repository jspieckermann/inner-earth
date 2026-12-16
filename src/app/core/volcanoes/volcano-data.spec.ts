import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { VOLCANO_TYPES } from './volcano';
import { VolcanoDataFile } from './volcano-catalog';
import { VOLCANO_DATA_META } from './volcano-data-meta';
import { VOLCANOES } from './volcanoes';

/** Prüft die echte, vom Skript erzeugte Datei mit allen Vulkanen. */
const data = JSON.parse(readFileSync(resolve('public/data/volcanoes.json'), 'utf8')) as VolcanoDataFile & {
  meta: { version: string; doi: string; count: number };
};

/** Diese Vulkane der Startauswahl zählt das GVP zum Pleistozän; sie stehen nicht in der Holozän-Liste. */
const NOT_HOLOCENE = ['yellowstone', 'kilimanjaro', 'laacher-see'];

describe('volcano data file', () => {
  it('contains more than 1,000 volcanoes with unique kebab-case ids and matching meta data', () => {
    expect(data.volcanoes.length).toBeGreaterThan(1000);
    const ids = data.volcanoes.map((v) => v.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
    expect(data.meta.count).toBe(data.volcanoes.length);
    expect(data.meta.version).toBe(VOLCANO_DATA_META.version);
    expect(data.meta.doi).toBe(VOLCANO_DATA_META.doi);
  });

  it('has valid coordinates, elevations, types and statuses', () => {
    // Senken an Land unter dem Meeresspiegel: keine Unterseevulkane.
    const onLand = new Set(['dallol', 'salton-buttes']);
    data.volcanoes.forEach(({ id, coordinates: [lng, lat], elevation, type, status, lastEruption }) => {
      expect(Math.abs(lng), id).toBeLessThanOrEqual(180);
      expect(Math.abs(lat), id).toBeLessThanOrEqual(90);
      expect(elevation === null || Number.isFinite(elevation), id).toBe(true);
      expect(VOLCANO_TYPES, id).toContain(type);
      expect(['active', 'dozing', 'sleeping'], id).toContain(status);
      expect(lastEruption === null || Number.isInteger(lastEruption), id).toBe(true);
      if (elevation !== null && elevation < 0 && !onLand.has(id)) expect(type, id).toBe('submarine');
    });
  });

  it('translates every country into both languages', () => {
    data.volcanoes.forEach(({ country }) => {
      const translated = data.countries[country];
      expect(translated?.de.trim(), country).toBeTruthy();
      expect(translated?.en.trim(), country).toBeTruthy();
    });
  });

  it('contains every Holocene volcano of the start selection', () => {
    const numbers = new Set(data.volcanoes.map((v) => v.gvp));
    VOLCANOES.filter((v) => !NOT_HOLOCENE.includes(v.id)).forEach((v) =>
      expect(numbers.has(v.gvpNumber), v.id).toBe(true),
    );
    VOLCANOES.filter((v) => NOT_HOLOCENE.includes(v.id)).forEach((v) =>
      expect(numbers.has(v.gvpNumber), v.id).toBe(false),
    );
  });
});
