import { Continent } from './volcano';
import { FAME_ORDER, VOLCANOES } from './volcanoes';

const CONTINENTS: Continent[] = ['europe', 'africa', 'asia', 'north-america', 'south-america', 'oceania', 'antarctica'];

describe('volcano start selection', () => {
  it('contains 20 to 30 volcanoes with unique kebab-case ids', () => {
    expect(VOLCANOES.length).toBeGreaterThanOrEqual(20);
    expect(VOLCANOES.length).toBeLessThanOrEqual(30);
    const ids = VOLCANOES.map((v) => v.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('covers every continent including Antarctica and the main volcano types', () => {
    const continents = new Set(VOLCANOES.map((v) => v.continent));
    CONTINENTS.forEach((c) => expect(continents).toContain(c));
    const types = new Set(VOLCANOES.map((v) => v.type));
    expect([...types].sort()).toEqual(['caldera', 'shield', 'stratovolcano']);
  });

  it('has valid coordinates and elevations, sorted from west to east', () => {
    VOLCANOES.forEach(({ coordinates: [lng, lat], elevation }) => {
      expect(lng).toBeGreaterThanOrEqual(-180);
      expect(lng).toBeLessThanOrEqual(180);
      expect(lat).toBeGreaterThanOrEqual(-90);
      expect(lat).toBeLessThanOrEqual(90);
      expect(elevation).toBeGreaterThan(0);
    });
    const longitudes = VOLCANOES.map((v) => v.coordinates[0]);
    expect(longitudes).toEqual([...longitudes].sort((a, b) => a - b));
  });

  it('has non-empty texts in both languages', () => {
    VOLCANOES.forEach((v) => {
      for (const text of [v.name, v.country, v.summary]) {
        expect(text.de.trim()).not.toBe('');
        expect(text.en.trim()).not.toBe('');
      }
    });
  });

  it('keeps the status consistent with the last eruption', () => {
    VOLCANOES.forEach(({ id, status, lastEruption }) => {
      const year = lastEruption.kind === 'year' ? lastEruption.year : undefined;
      if (lastEruption.kind === 'ongoing') expect(status, id).toBe('active');
      if (lastEruption.kind === 'yearsAgo') expect(status, id).toBe('sleeping');
      if (year !== undefined && year < 1526) expect(status, id).toBe('sleeping');
      if (year !== undefined && year >= 1526 && year < 2016) expect(status, id).toBe('dozing');
      if (year !== undefined && year >= 2016) expect(status, id).toBe('active');
    });
  });

  it('has unique GVP numbers and marks every volcano as having a detail page', () => {
    const numbers = VOLCANOES.map((v) => v.gvpNumber);
    expect(new Set(numbers).size).toBe(numbers.length);
    numbers.forEach((n) => expect(Number.isInteger(n) && n > 0).toBe(true));
    VOLCANOES.forEach((v) => expect(v.hasDetailPage).toBe(true));
  });

  it('ranks every volcano of the start selection exactly once by fame', () => {
    expect([...FAME_ORDER].sort()).toEqual(VOLCANOES.map((v) => v.id).sort());
  });
});
