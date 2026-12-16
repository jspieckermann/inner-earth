import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Position } from 'geojson';
import { LayerDataFile } from './map-layer-catalog';

/** Prüft die echte, vom Skript erzeugte Datei mit den Ebenendaten. */
const FILE = resolve('public/data/plates.json');
const data = JSON.parse(readFileSync(FILE, 'utf8')) as LayerDataFile;

const valid = ([lng, lat]: Position) => lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90;
const lines = () => data.boundaries.features.map((f) => f.geometry.coordinates);
/** Mindestens ein Punkt der Linien liegt im Rechteck [West, Süd, Ost, Nord]. */
const passes = (all: Position[][], [w, s, e, n]: [number, number, number, number]) =>
  all.some((line) => line.some(([lng, lat]) => lng >= w && lng <= e && lat >= s && lat <= n));

describe('layer data file', () => {
  it('stays below 150 kB and names source and licence', () => {
    expect(statSync(FILE).size).toBeLessThan(150 * 1024);
    expect(data.meta['license']).toContain('ODC-BY 1.0');
    expect(data.meta['licenseUrl']).toBe('https://opendatacommons.org/licenses/by/1-0/');
    expect(data.meta['basedOn']).toContain('doi:10.1029/2001GC000252');
  });

  it('contains valid line geometries split at the date line', () => {
    expect(data.boundaries.features.length).toBeGreaterThan(100);
    for (const line of [...lines(), ...data.ringOfFire.geometry.coordinates]) {
      expect(line.length).toBeGreaterThanOrEqual(2);
      line.forEach((p) => expect(valid(p)).toBe(true));
      // Kein Abschnitt springt um die halbe Erde: An der Datumsgrenze ist die Linie geteilt.
      line.slice(1).forEach((p, i) => expect(Math.abs(p[0] - line[i][0])).toBeLessThan(180));
    }
  });

  it('labels the large plates in both languages at valid points', () => {
    expect(data.plates.features.length).toBeGreaterThanOrEqual(12);
    for (const f of data.plates.features) {
      expect(f.properties.de.length).toBeGreaterThan(0);
      expect(f.properties.en.length).toBeGreaterThan(0);
      expect(valid(f.geometry.coordinates)).toBe(true);
    }
    const plates = data.plates.features.map((f) => f.properties.en);
    expect(plates).toContain('Pacific Plate');
  });

  it('has a plate boundary through Iceland and east of Japan', () => {
    expect(passes(lines(), [-24, 63.3, -13.5, 66.6])).toBe(true);
    expect(passes(lines(), [141.5, 33, 146, 41])).toBe(true);
  });

  it('keeps the plate boundaries uniform without attributes', () => {
    data.boundaries.features.forEach((f) => expect(f.properties).toEqual({}));
    expect(Object.keys(data)).toEqual(['meta', 'boundaries', 'ringOfFire', 'plates']);
  });

  it('draws the Ring of Fire from New Zealand to the Andes', () => {
    const ring = data.ringOfFire.geometry.coordinates;
    expect(passes(ring, [166, -48, 178, -36])).toBe(true);
    expect(passes(ring, [138, 34, 143, 41])).toBe(true);
    expect(passes(ring, [-160, 52, -150, 60])).toBe(true);
    expect(passes(ring, [-76, -53, -68, -30])).toBe(true);
  });
});
