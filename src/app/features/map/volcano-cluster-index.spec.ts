import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Volcano } from '../../core/volcanoes/volcano';
import { mergeVolcanoes, VolcanoDataFile } from '../../core/volcanoes/volcano-catalog';
import { TOP_VOLCANOES } from '../../core/volcanoes/famous-volcanoes';
import { VOLCANOES } from '../../core/volcanoes/volcanoes';
import { ClusterItem, MapItem, clusterLevel, VolcanoClusterIndex } from './volcano-cluster-index';
import { MAX_ZOOM, NEAR_ZOOM } from './map-style';

const ALL = mergeVolcanoes(JSON.parse(readFileSync(resolve('public/data/volcanoes.json'), 'utf8')) as VolcanoDataFile);

function volcano(id: string, coordinates: [number, number], status: Volcano['status'] = 'sleeping'): Volcano {
  return {
    id,
    gvpNumber: 1,
    name: { de: id, en: id },
    country: { de: 'Land', en: 'Country' },
    coordinates,
    elevation: 100,
    type: 'stratovolcano',
    status,
    lastEruption: { kind: 'unknown' },
    hasDetailPage: false,
  };
}

const count = (items: MapItem[]) => items.reduce((sum, i) => sum + (i.kind === 'cluster' ? i.count : 1), 0);
const clusters = (items: MapItem[]) => items.filter((i): i is ClusterItem => i.kind === 'cluster');

describe('VolcanoClusterIndex', () => {
  const index = new VolcanoClusterIndex(ALL);

  it('represents every volcano exactly once on every zoom level', () => {
    for (let zoom = 0; zoom <= MAX_ZOOM; zoom++) {
      const items = index.items(zoom, null);
      expect(count(items), `zoom ${zoom}`).toBe(ALL.length);
    }
  });

  it('shows mostly groups on the world level and breaks them up when zooming in', () => {
    const world = index.items(1.4, null);
    expect(clusters(world).length).toBeGreaterThan(0);
    expect(world.length).toBeLessThan(ALL.length / 5);
    const closer = index.items(5, null);
    expect(closer.length).toBeGreaterThan(world.length);
  });

  it('groups only nearly identical positions on the near level', () => {
    const near = index.items(NEAR_ZOOM, { west: 13.6, south: 40.5, east: 14.9, north: 41.1 });
    const ids = near.filter((i) => i.kind === 'volcano').map((i) => (i.kind === 'volcano' ? i.volcano.id : ''));
    expect(ids).toEqual(expect.arrayContaining(['vesuvius', 'campi-flegrei', 'ischia']));
  });

  it('counts active volcanoes and names the best known volcano of the start selection', () => {
    const items = new VolcanoClusterIndex([
      volcano('a', [14.0, 40.8], 'active'),
      volcano('b', [14.01, 40.8], 'active'),
      VOLCANOES.find((v) => v.id === 'vesuvius')!,
      VOLCANOES.find((v) => v.id === 'stromboli')!,
      volcano('c', [14.02, 40.81]),
    ]).items(0, null);
    expect(items).toHaveLength(1);
    const group = items[0] as ClusterItem;
    expect(group.count).toBe(5);
    expect(group.active).toBe(3); // a, b, Stromboli
    expect(group.famous?.id).toBe('vesuvius');
  });

  it('names no best known volcano when the group has none of the start selection', () => {
    const [group] = new VolcanoClusterIndex([volcano('a', [0, 0]), volcano('b', [0.01, 0])]).items(0, null) as ClusterItem[];
    expect(group.famous).toBeNull();
    expect(group.active).toBe(0);
  });

  it('knows how far to zoom, what a group breaks into and which volcanoes it holds', () => {
    const local = new VolcanoClusterIndex([volcano('w', [10, 0]), volcano('e', [10.5, 0]), volcano('x', [10.25, 0.3])]);
    const [group] = local.items(0, null) as ClusterItem[];
    const zoom = local.expansionZoom(group.clusterId);
    expect(zoom).toBeGreaterThan(0);
    expect(zoom).toBeLessThanOrEqual(MAX_ZOOM);
    expect(count(local.children(group.clusterId))).toBe(3);
    expect(local.leaves(group.clusterId).map((v) => v.id)).toEqual(['w', 'x', 'e']);
  });

  it('cannot break up volcanoes at the same position on the largest zoom level', () => {
    const local = new VolcanoClusterIndex([volcano('a', [5, 5]), volcano('b', [5.00001, 5]), volcano('c', [5, 5.00001])]);
    const [group] = local.items(MAX_ZOOM, null) as ClusterItem[];
    expect(group.kind).toBe('cluster');
    expect(local.expansionZoom(group.clusterId)).toBeGreaterThan(MAX_ZOOM);
  });

  it('sorts from west to east and queries only the visible area plus a margin in the flat map', () => {
    const items = index.items(6, { west: 10, south: 36, east: 16, north: 42 });
    const longitudes = items.map((i) => i.coordinates[0]);
    expect(longitudes).toEqual([...longitudes].sort((a, b) => a - b));
    longitudes.forEach((lng) => expect(lng).toBeGreaterThan(8));
    longitudes.forEach((lng) => expect(lng).toBeLessThan(18));
  });

  it('handles views across the date line and views wider than the world', () => {
    const across = index.items(6, { west: 170, south: -50, east: 190, north: -10 });
    expect(across.some((i) => i.coordinates[0] < -170)).toBe(true);
    expect(across.some((i) => i.coordinates[0] > 170)).toBe(true);
    expect(count(index.items(3, { west: -300, south: -80, east: 300, north: 80 }))).toBe(ALL.length);
  });

  it('rounds zoom levels robustly against floating point noise of the map', () => {
    expect(clusterLevel(2.999999999999999)).toBe(3);
    expect(clusterLevel(2.99)).toBe(2);
    expect(clusterLevel(-1)).toBe(0);
    expect(clusterLevel(14)).toBe(MAX_ZOOM);
  });
});

describe('VolcanoClusterIndex without groups', () => {
  const index = new VolcanoClusterIndex(TOP_VOLCANOES, { cluster: false });

  it('shows the 50 most famous volcanoes one by one on every zoom level, from west to east', () => {
    for (let zoom = 0; zoom <= MAX_ZOOM; zoom++) {
      const items = index.items(zoom, null);
      expect(items.every((i) => i.kind === 'volcano'), `zoom ${zoom}`).toBe(true);
      expect(items).toHaveLength(50);
      const longitudes = items.map((i) => i.coordinates[0]);
      expect(longitudes).toEqual([...longitudes].sort((a, b) => a - b));
    }
  });

  it('keeps volcanoes with the same position apart', () => {
    const items = new VolcanoClusterIndex([volcano('a', [5, 5]), volcano('b', [5, 5])], { cluster: false }).items(MAX_ZOOM, null);
    expect(items.map((i) => i.key)).toEqual(['v:a', 'v:b']);
  });

  it('returns only volcanoes in the visible area, also across the date line', () => {
    const italy = index.items(6, { west: 13.6, south: 37, east: 15.6, north: 41.1 });
    expect(italy.map((i) => (i.kind === 'volcano' ? i.volcano.id : ''))).toEqual(
      expect.arrayContaining(['vesuvius', 'campi-flegrei', 'etna', 'stromboli']),
    );
    expect(italy.length).toBeLessThan(10);
    const pacific = index.items(4, { west: 170, south: -45, east: 190, north: -15 });
    const ids = pacific.map((i) => (i.kind === 'volcano' ? i.volcano.id : ''));
    expect(ids).toEqual(expect.arrayContaining(['taupo', 'ruapehu', 'hunga-tonga-hunga-ha-apai']));
  });
});
