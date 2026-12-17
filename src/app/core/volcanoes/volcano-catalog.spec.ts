import { TestBed } from '@angular/core/testing';
import { mergeVolcanoes, VOLCANO_DATA_LOADER, VolcanoCatalog, VolcanoDataFile, VolcanoRecord } from './volcano-catalog';
import { FAMOUS_VOLCANOES, TOP_VOLCANOES } from './famous-volcanoes';
import { VOLCANOES } from './volcanoes';

const record = (overrides: Partial<VolcanoRecord>): VolcanoRecord => ({
  id: 'campi-flegrei',
  gvp: 211010,
  name: 'Campi Flegrei',
  country: 'Italy',
  coordinates: [14.139, 40.827],
  elevation: 458,
  type: 'caldera',
  status: 'dozing',
  lastEruption: 1538,
  ...overrides,
});

const DATA: VolcanoDataFile = {
  countries: { Italy: { de: 'Italien', en: 'Italy' }, 'Undersea Features': { de: 'Internationale Gewässer', en: 'International waters' } },
  volcanoes: [
    record({}),
    // Vesuv im GVP: wird durch den kuratierten Datensatz ersetzt.
    record({ id: 'vesuvius-gvp', gvp: 211020, name: 'Vesuvius', type: 'stratovolcano', coordinates: [14.426, 40.821] }),
    record({ id: 'deep-one', gvp: 999999, name: 'Deep One', country: 'Undersea Features', elevation: -900, type: 'submarine', lastEruption: null, status: 'sleeping', coordinates: [-30, 0] }),
  ],
};

describe('mergeVolcanoes', () => {
  it('replaces GVP records by curated ones with the same volcano number', () => {
    const merged = mergeVolcanoes(DATA);
    const vesuvius = merged.filter((v) => v.gvpNumber === 211020);
    expect(vesuvius).toHaveLength(1);
    expect(vesuvius[0].id).toBe('vesuvius');
    expect(vesuvius[0].name.de).toBe('Vesuv');
    expect(vesuvius[0].hasDetailPage).toBe(true);
  });

  it('converts GVP records into short profiles in both languages', () => {
    const merged = mergeVolcanoes(DATA, VOLCANOES);
    const campi = merged.find((v) => v.id === 'campi-flegrei')!;
    expect(campi.country).toEqual({ de: 'Italien', en: 'Italy' });
    expect(campi.name).toEqual({ de: 'Campi Flegrei', en: 'Campi Flegrei' });
    expect(campi.lastEruption).toEqual({ kind: 'year', year: 1538 });
    expect(campi.hasDetailPage).toBe(false);
    expect(campi.summary).toBeUndefined();
    expect(merged.find((v) => v.id === 'deep-one')!.lastEruption).toEqual({ kind: 'unknown' });
  });

  it('gives the further famous volcanoes their usual names and keeps their ids', () => {
    const merged = mergeVolcanoes(DATA);
    const campi = merged.filter((v) => v.gvpNumber === 211010);
    expect(campi).toHaveLength(1);
    expect(campi[0]).toBe(FAMOUS_VOLCANOES.find((v) => v.id === 'campi-flegrei'));
    expect(campi[0].hasDetailPage).toBe(false);
  });

  it('keeps curated volcanoes missing from the data and sorts from west to east', () => {
    const merged = mergeVolcanoes(DATA, VOLCANOES);
    expect(merged).toHaveLength(2 + VOLCANOES.length);
    VOLCANOES.forEach((v) => expect(merged.some((m) => m.id === v.id)).toBe(true));
    const longitudes = merged.map((v) => v.coordinates[0]);
    expect(longitudes).toEqual([...longitudes].sort((a, b) => a - b));
  });

  it('rejects records with an unknown country', () => {
    expect(() => mergeVolcanoes({ ...DATA, volcanoes: [record({ gvp: 999998, country: 'Atlantis' })] })).toThrow(/Atlantis/);
  });
});

describe('VolcanoCatalog', () => {
  function setup(loader: () => Promise<VolcanoDataFile>) {
    TestBed.configureTestingModule({ providers: [{ provide: VOLCANO_DATA_LOADER, useValue: loader }] });
    return TestBed.inject(VolcanoCatalog);
  }

  it('offers the 50 most famous volcanoes and loads nothing until asked', () => {
    const loader = vi.fn(() => Promise.resolve(DATA));
    const catalog = setup(loader);
    expect(catalog.status()).toBe('idle');
    expect(catalog.volcanoes()).toBe(TOP_VOLCANOES);
    expect(catalog.byId('cameroon')?.name.en).toBe('Mount Cameroon');
    expect(loader).not.toHaveBeenCalled();
  });

  it('loads all volcanoes on request, only once', async () => {
    const loader = vi.fn(() => Promise.resolve(DATA));
    const catalog = setup(loader);
    catalog.load();
    expect(catalog.status()).toBe('loading');
    catalog.load();
    await vi.waitFor(() => expect(catalog.status()).toBe('ready'));
    catalog.load();
    expect(loader).toHaveBeenCalledTimes(1);
    // 3 Datensätze, davon Vesuv und Campi Flegrei ersetzt, plus die übrigen kuratierten Vulkane.
    expect(catalog.volcanoes()).toHaveLength(1 + VOLCANOES.length + FAMOUS_VOLCANOES.length);
    expect(catalog.byId('campi-flegrei')?.name.de).toBe('Campi Flegrei');
    expect(catalog.byId('gibt-es-nicht')).toBeNull();
  });

  it('keeps the 50 most famous volcanoes when loading fails and tries again on the next request', async () => {
    const loader = vi.fn<() => Promise<VolcanoDataFile>>().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(DATA);
    const catalog = setup(loader);
    catalog.load();
    await vi.waitFor(() => expect(catalog.status()).toBe('error'));
    expect(catalog.volcanoes()).toBe(TOP_VOLCANOES);
    expect(catalog.byId('vesuvius')?.hasDetailPage).toBe(true);
    catalog.load();
    await vi.waitFor(() => expect(catalog.status()).toBe('ready'));
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it('loads the data file relative to the document base by default', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify(DATA)));
    const loader = TestBed.inject(VOLCANO_DATA_LOADER);
    await expect(loader()).resolves.toEqual(DATA);
    expect(String(fetchMock.mock.calls[0][0])).toMatch(/data\/volcanoes\.json$/);
    fetchMock.mockResolvedValue(new Response('', { status: 404 }));
    await expect(loader()).rejects.toThrow(/404/);
    fetchMock.mockRestore();
  });
});
