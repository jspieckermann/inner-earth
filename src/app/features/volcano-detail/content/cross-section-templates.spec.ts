import { CROSS_SECTION_TEMPLATES, crossSectionFromTemplate } from './cross-section-templates';
import { CrossSectionPart } from './volcano-detail-content';

const title = { de: 'Querschnitt', en: 'Cross-section' };
const ids = (parts: readonly CrossSectionPart[]) => parts.map((p) => p.id);
const heights = (ground: string) => [...ground.matchAll(/[ML][\d.]+ ([\d.]+)/g)].map((m) => Number(m[1]));

describe('crossSectionFromTemplate', () => {
  it.each(CROSS_SECTION_TEMPLATES)('%s has magma chamber and conduit with texts in both languages', (template) => {
    const section = crossSectionFromTemplate(template, { title });
    expect(ids(section.parts).slice(0, 2)).toEqual(['magma', 'conduit']);
    expect(section.viewBox).toBe('0 0 960 440');
    expect(section.ground).toMatch(/^M0 [\d.]+L.*V440H0Z$/);
    for (const part of section.parts) {
      expect(part.shape.d, `${template} ${part.id}`).toMatch(/^M/);
      for (const text of [part.label.de, part.label.en, part.text.de, part.text.en]) expect(text.trim()).not.toBe('');
    }
    expect(section.labels.at(-1)?.text.de).toBe('Höhen stark überhöht, nicht maßstabsgetreu');
  });

  it('gives every template its typical parts', () => {
    const partsOf = (template: (typeof CROSS_SECTION_TEMPLATES)[number]) => ids(crossSectionFromTemplate(template, { title }).parts);
    expect(partsOf('stratovolcano')).toEqual(['magma', 'conduit', 'crater', 'layers']);
    expect(partsOf('shield')).toEqual(['magma', 'conduit', 'crater', 'flows']);
    expect(partsOf('caldera')).toEqual(['magma', 'conduit', 'caldera', 'wall']);
    expect(partsOf('lava-dome')).toEqual(['magma', 'conduit', 'dome']);
    expect(partsOf('volcanic-field')).toEqual(['magma', 'conduit', 'cone', 'field']);
    expect(partsOf('submarine')).toEqual(['magma', 'conduit', 'seamount', 'sea']);
  });

  it('names the layers of a stratovolcano', () => {
    const layers = crossSectionFromTemplate('stratovolcano', { title }).parts.find((p) => p.id === 'layers')!;
    expect(layers.label).toEqual({ de: 'Lava- und Ascheschichten', en: 'Layers of lava and ash' });
    expect(layers.shape.material).toBe('strata');
  });

  it('scales the relief and the crater', () => {
    const low = crossSectionFromTemplate('stratovolcano', { title, height: 0.5 });
    const high = crossSectionFromTemplate('stratovolcano', { title });
    expect(Math.min(...heights(low.ground))).toBeGreaterThan(Math.min(...heights(high.ground)));
    const crater = (craterWidth: number) =>
      crossSectionFromTemplate('caldera', { title, craterWidth }).parts.find((p) => p.id === 'caldera')!.shape.d;
    expect(crater(0.7)).not.toBe(crater(1));
    // Werte außerhalb des Gültigkeitsbereichs werden begrenzt.
    expect(crossSectionFromTemplate('stratovolcano', { title, height: 9 }).ground).toBe(
      crossSectionFromTemplate('stratovolcano', { title, height: 1.4 }).ground,
    );
  });

  it('fills basin and coast with water below the sea level, and leaves the sea out without one', () => {
    const coastal = crossSectionFromTemplate('caldera', { title, seaLevel: 170 / 440 });
    expect(coastal.seaLevelY).toBe(170);
    expect(ids(coastal.parts)).toEqual(['magma', 'conduit', 'caldera', 'wall', 'sea']);
    expect(coastal.parts.find((p) => p.id === 'caldera')?.shape).toEqual({
      d: 'M322 170L330 230L340 300L360 318L680 318L690 260L698 170Z',
      material: 'water',
    });
    expect(coastal.parts.find((p) => p.id === 'sea')?.shape.d).toBe(
      'M0 170L0 250L60 232L120 200L150 170Z M912 170L940 196L960 210L960 170Z',
    );
    expect(coastal.labels.find((l) => l.text.de === 'Meeresspiegel')?.x).toBe(20);
    // Liegt das Wasser nur in der Caldera, steht die Beschriftung über ihr statt auf der Calderawand.
    const inland = crossSectionFromTemplate('caldera', { title, seaLevel: 290 / 440 });
    expect(inland.labels.find((l) => l.text.de === 'Meeresspiegel')?.x).toBeGreaterThan(300);
    // Eine Seite kann die Beschriftung selbst setzen, z. B. wenn das Meer nur auf einer Seite liegt.
    const placed = crossSectionFromTemplate('caldera', { title, seaLevel: 290 / 440, seaLabelX: 800 });
    expect(placed.labels.find((l) => l.text.de === 'Meeresspiegel')?.x).toBe(800);

    const dry = crossSectionFromTemplate('caldera', { title });
    expect(dry.seaLevelY).toBeUndefined();
    expect(dry.parts.find((p) => p.id === 'caldera')?.shape.material).toBe('lava');
    expect(dry.labels.map((l) => l.text.de)).not.toContain('Meeresspiegel');
  });

  it('labels a lake in the caldera with its own name instead of the sea level', () => {
    const seaLabel = { de: 'Seespiegel', en: 'Lake level' };
    const lake = crossSectionFromTemplate('caldera', { title, seaLevel: 290 / 440, seaLabel });
    const label = lake.labels.find((l) => l.text.de === 'Seespiegel');
    expect(label?.text).toEqual(seaLabel);
    expect(label?.x).toBeGreaterThan(300);
    const texts = [
      ...lake.labels.flatMap((l) => [l.text.de, l.text.en]),
      ...lake.parts.flatMap((p) => [p.label.de, p.label.en, p.text.de, p.text.en]),
    ];
    expect(texts.filter((t) => /Meeresspiegel|Sea level/.test(t))).toEqual([]);
    expect(lake.parts.map((p) => p.id)).not.toContain('sea');

    const sea = crossSectionFromTemplate('caldera', { title, seaLevel: 290 / 440 });
    expect(sea.labels.find((l) => l.y === label?.y)?.text).toEqual({ de: 'Meeresspiegel', en: 'Sea level' });
  });

  it('places a submarine volcano below the sea by default', () => {
    const section = crossSectionFromTemplate('submarine', { title });
    expect(section.seaLevelY).toBe(62);
    const sea = section.parts.find((p) => p.id === 'sea')!;
    expect(sea.shape.material).toBe('water');
    expect(sea.label.de).toBe('Meer');
    expect(sea.shape.d).toMatch(/^M0 62L0 372L.*L960 62Z$/);
  });

  it('adds, adapts and leaves out parts', () => {
    const island: CrossSectionPart = {
      id: 'island',
      label: { de: 'Insel', en: 'Island' },
      text: { de: 'Neue Insel.', en: 'New island.' },
      shape: { d: 'M1 1L2 2Z', material: 'lava' },
      marker: [1, 1],
    };
    const section = crossSectionFromTemplate('stratovolcano', {
      title,
      sides: { west: { de: 'West', en: 'West' }, east: { de: 'Ost', en: 'East' } },
      extraParts: [{ part: island, after: 'conduit' }, { part: { ...island, id: 'end' } }],
      overrides: { crater: { label: { de: 'Gipfelkrater', en: 'Summit crater' } } },
      omit: ['layers'],
    });
    expect(ids(section.parts)).toEqual(['magma', 'conduit', 'island', 'crater', 'end']);
    expect(section.parts.find((p) => p.id === 'crater')?.label.de).toBe('Gipfelkrater');
    expect(section.parts.find((p) => p.id === 'crater')?.text.de).toContain('trichterförmige');
    expect(section.labels.slice(0, 2).map((l) => [l.text.de, l.anchor ?? 'start'])).toEqual([
      ['West', 'start'],
      ['Ost', 'end'],
    ]);
  });

  it('gives every template water and a sea part when it has a sea level', () => {
    for (const template of ['stratovolcano', 'shield', 'lava-dome', 'volcanic-field'] as const) {
      const island = crossSectionFromTemplate(template, { title, seaLevel: 0.62 });
      const sea = island.parts.find((p) => p.id === 'sea');
      expect(sea?.shape.material, template).toBe('water');
      expect(sea?.label.de, template).toBe('Meer');
      expect(sea?.shape.d, template).toMatch(/^M0 273L0 300L.*Z M.*Z$/);
      expect(sea?.marker, template).toEqual([52, 287]);
      expect(ids(crossSectionFromTemplate(template, { title }).parts), template).not.toContain('sea');
    }
  });

  it('stops on typos in overrides, omit and extraParts, and on leaving out required parts', () => {
    const island: CrossSectionPart = {
      id: 'island',
      label: { de: 'Insel', en: 'Island' },
      text: { de: 'Neue Insel.', en: 'New island.' },
      shape: { d: 'M1 1L2 2Z', material: 'lava' },
      marker: [1, 1],
    };
    expect(() => crossSectionFromTemplate('caldera', { title, overrides: { calderra: { marker: [0, 0] } } })).toThrow(
      'Querschnitt-Vorlage caldera (Teile: magma, conduit, caldera, wall, sea): unbekannte Teile in overrides: calderra',
    );
    expect(() => crossSectionFromTemplate('caldera', { title, omit: ['walls'] })).toThrow('unbekannte Teile in omit: walls');
    expect(() => crossSectionFromTemplate('caldera', { title, extraParts: [{ part: island, after: 'wal' }] })).toThrow(
      'unbekannte Teile in extraParts.after: wal',
    );
    expect(() => crossSectionFromTemplate('caldera', { title, omit: ['magma', 'conduit'] })).toThrow(
      'nicht weglassbar: magma, conduit',
    );
    expect(() => crossSectionFromTemplate('caldera', { title, extraParts: [{ part: { ...island, id: 'wall' } }] })).toThrow(
      'doppelte Teile: wall',
    );
    // Ein Teil darf hinter einem anderen zusätzlichen Teil stehen; Anpassungen der Meeresfläche sind ohne Meer erlaubt.
    const section = crossSectionFromTemplate('caldera', {
      title,
      extraParts: [{ part: island }, { part: { ...island, id: 'islet' }, after: 'island' }],
      overrides: { sea: { text: { de: 'x', en: 'x' } } },
    });
    expect(ids(section.parts)).toEqual(['magma', 'conduit', 'caldera', 'wall', 'island', 'islet']);
  });
});
