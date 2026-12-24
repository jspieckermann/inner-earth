import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { hasDetailPage } from './detail-pages';
import { FAMOUS_VOLCANOES, TOP_VOLCANOES } from './famous-volcanoes';
import { Continent, CuratedVolcano, FamousVolcano } from './volcano';
import { VolcanoDataFile } from './volcano-catalog';
import { VOLCANOES } from './volcanoes';

const data = JSON.parse(readFileSync(resolve('public/data/volcanoes.json'), 'utf8')) as VolcanoDataFile;

/** Bewusste Abweichungen vom GVP-Typ, fachlich geprüft: Bei Novarupta brach 1912 ein Lavadom aus, die Caldera liegt am Katmai. */
const TYPE_OVERRIDES: Readonly<Record<string, string>> = { novarupta: 'lava-dome' };

describe('the 50 most famous volcanoes', () => {
  it('are the 25 of the start selection and 25 further volcanoes with unique ids and numbers', () => {
    expect(TOP_VOLCANOES).toHaveLength(50);
    expect(FAMOUS_VOLCANOES).toHaveLength(25);
    VOLCANOES.forEach((v) => expect(TOP_VOLCANOES).toContain(v));
    expect(new Set(TOP_VOLCANOES.map((v) => v.id)).size).toBe(50);
    expect(new Set(TOP_VOLCANOES.map((v) => v.gvpNumber)).size).toBe(50);
    FAMOUS_VOLCANOES.forEach((v) => expect(v.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('cover every continent including Antarctica and are sorted from west to east', () => {
    const continents = new Set<Continent>(
      (TOP_VOLCANOES as readonly (CuratedVolcano | FamousVolcano)[]).map((v) => v.continent),
    );
    expect([...continents].sort()).toEqual(
      ['africa', 'antarctica', 'asia', 'europe', 'north-america', 'oceania', 'south-america'],
    );
    const longitudes = TOP_VOLCANOES.map((v) => v.coordinates[0]);
    expect(longitudes).toEqual([...longitudes].sort((a, b) => a - b));
  });

  it('have a finished detail page, and names, countries and a summary in both languages', () => {
    for (const v of TOP_VOLCANOES) {
      expect(hasDetailPage(v.id), v.id).toBe(true);
      for (const text of [v.name.de, v.name.en, v.country.de, v.country.en, v.summary?.de, v.summary?.en]) {
        expect(text?.trim(), v.id).toBeTruthy();
      }
    }
  });

  it('match the GVP data file in id, position, elevation, type, status and last eruption', () => {
    const byNumber = new Map(data.volcanoes.map((r) => [r.gvp, r]));
    for (const v of FAMOUS_VOLCANOES) {
      const record = byNumber.get(v.gvpNumber);
      expect(record, v.id).toBeDefined();
      expect(v.id).toBe(record!.id);
      expect(v.coordinates).toEqual(record!.coordinates);
      expect(v.elevation, v.id).toBe(record!.elevation);
      expect(v.type, v.id).toBe(TYPE_OVERRIDES[v.id] ?? record!.type);
      expect(v.status, v.id).toBe(record!.status);
      expect(v.lastEruption, v.id).toEqual(
        record!.lastEruption === null ? { kind: 'unknown' } : { kind: 'year', year: record!.lastEruption },
      );
    }
  });
});
