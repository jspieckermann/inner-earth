import { TestBed } from '@angular/core/testing';
import { LayerDataFile, MAP_LAYER_DATA_LOADER, MapLayerCatalog } from './map-layer-catalog';

const DATA: LayerDataFile = {
  meta: {},
  boundaries: { type: 'FeatureCollection', features: [] },
  ringOfFire: { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: [] } },
  plates: { type: 'FeatureCollection', features: [] },
};

describe('MapLayerCatalog', () => {
  function setup(loader: () => Promise<LayerDataFile>) {
    TestBed.configureTestingModule({ providers: [{ provide: MAP_LAYER_DATA_LOADER, useValue: loader }] });
    return TestBed.inject(MapLayerCatalog);
  }

  it('loads only on request and only once', async () => {
    const loader = vi.fn(() => Promise.resolve(DATA));
    const catalog = setup(loader);
    expect(catalog.status()).toBe('idle');
    expect(loader).not.toHaveBeenCalled();
    catalog.load();
    expect(catalog.status()).toBe('loading');
    catalog.load();
    await vi.waitFor(() => expect(catalog.status()).toBe('ready'));
    catalog.load();
    expect(loader).toHaveBeenCalledTimes(1);
    expect(catalog.data()).toBe(DATA);
  });

  it('reports an error and tries again on the next request', async () => {
    const loader = vi.fn<() => Promise<LayerDataFile>>().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(DATA);
    const catalog = setup(loader);
    catalog.load();
    await vi.waitFor(() => expect(catalog.status()).toBe('error'));
    expect(catalog.data()).toBeNull();
    catalog.load();
    await vi.waitFor(() => expect(catalog.status()).toBe('ready'));
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it('loads the data file relative to the document base by default', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify(DATA)));
    const loader = TestBed.inject(MAP_LAYER_DATA_LOADER);
    await expect(loader()).resolves.toEqual(DATA);
    expect(String(fetchMock.mock.calls[0][0])).toMatch(/data\/plates\.json$/);
    fetchMock.mockResolvedValue(new Response('', { status: 503 }));
    await expect(loader()).rejects.toThrow(/503/);
    fetchMock.mockRestore();
  });
});
