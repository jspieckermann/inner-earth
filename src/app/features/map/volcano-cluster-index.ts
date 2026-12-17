import Supercluster, { type ClusterFeature, type ClusterProperties, type PointFeature } from 'supercluster';
import { Volcano } from '../../core/volcanoes/volcano';
import { FAME_ORDER } from '../../core/volcanoes/volcanoes';
import type { LngLat, MapBounds } from './map-factory';
import { MAX_ZOOM } from './map-style';

/** Abstand in Pixeln, unter dem Vulkane zu einer Gruppe zusammengefasst werden (Richtwert, im Prototyp zu justieren). */
export const CLUSTER_RADIUS_PX = 48;
/** So viel Rand (Anteil der Breite bzw. Höhe) wird um den sichtbaren Ausschnitt mit abgefragt. */
const BOUNDS_MARGIN = 0.25;
const WORLD: [number, number, number, number] = [-180, -90, 180, 90];
const UNRANKED = Number.MAX_SAFE_INTEGER;

interface PointProps {
  id: string;
  active: number;
  fame: number;
}

interface ClusterProps {
  active: number;
  fame: number;
  famousId: string | null;
}

export interface VolcanoItem {
  readonly kind: 'volcano';
  readonly key: string;
  readonly coordinates: LngLat;
  readonly volcano: Volcano;
}

export interface ClusterItem {
  readonly kind: 'cluster';
  readonly key: string;
  readonly coordinates: LngLat;
  readonly clusterId: number;
  readonly count: number;
  readonly active: number;
  /** Bekanntester Vulkan der Startauswahl in der Gruppe, sonst `null`. */
  readonly famous: Volcano | null;
}

export type MapItem = VolcanoItem | ClusterItem;

/** Normiert einen Längengrad auf -180 … 180. */
function wrapLongitude(lng: number): number {
  return ((((lng + 180) % 360) + 360) % 360) - 180;
}

/** Ausschnitt mit Rand als Abfragefenster; `null` (Globus) oder ein Ausschnitt über die ganze Erde fragt alles ab. */
function queryBox(bounds: MapBounds | null): [number, number, number, number] {
  if (!bounds) return WORLD;
  const width = bounds.east - bounds.west;
  const height = bounds.north - bounds.south;
  if (width * (1 + 2 * BOUNDS_MARGIN) >= 360) return WORLD;
  return [
    wrapLongitude(bounds.west - width * BOUNDS_MARGIN),
    Math.max(-90, bounds.south - height * BOUNDS_MARGIN),
    wrapLongitude(bounds.east + width * BOUNDS_MARGIN),
    Math.min(90, bounds.north + height * BOUNDS_MARGIN),
  ];
}

/**
 * Fasst Vulkane abhängig von der Zoomstufe zu Gruppen zusammen (Mercator-Pixelebene, wie die Kacheln der Karte).
 * Jede Gruppe kennt die Zahl ihrer aktiven Vulkane und ihren bekanntesten Vulkan der Startauswahl.
 */
/** Rundungsfehler der Karte: Nach einem Zoom auf Stufe 3 meldet sie z. B. 2,999999999999999. */
const ZOOM_EPSILON = 1e-6;

/** Ganzzahlige Gruppierungsstufe zu einer Zoomstufe, robust gegen Rundungsfehler der Karte. */
export function clusterLevel(zoom: number): number {
  return Math.max(0, Math.min(MAX_ZOOM, Math.floor(zoom + ZOOM_EPSILON)));
}

export interface ClusterIndexOptions {
  /** Abstand in Pixeln, unter dem Vulkane zu einer Gruppe werden. */
  readonly radius?: number;
  /** `false`: keine Gruppen, jeder Vulkan einzeln (Modus „Bekannteste Vulkane“). */
  readonly cluster?: boolean;
}

export class VolcanoClusterIndex {
  private readonly index: Supercluster<PointProps, ClusterProps>;
  private readonly byId: Map<string, Volcano>;
  /** Alle Vulkane von West nach Ost, wenn nicht gruppiert wird; sonst `null`. */
  private readonly singles: readonly Volcano[] | null;

  constructor(volcanoes: readonly Volcano[], { radius = CLUSTER_RADIUS_PX, cluster = true }: ClusterIndexOptions = {}) {
    this.byId = new Map(volcanoes.map((v) => [v.id, v]));
    this.singles = cluster ? null : [...volcanoes].sort((a, b) => a.coordinates[0] - b.coordinates[0]);
    const rank = new Map(FAME_ORDER.map((id, i) => [id, i]));
    this.index = new Supercluster<PointProps, ClusterProps>({
      radius,
      maxZoom: MAX_ZOOM,
      map: (p) => ({ active: p.active, fame: p.fame, famousId: p.fame === UNRANKED ? null : p.id }),
      reduce: (acc, p) => {
        acc.active += p.active;
        if (p.fame < acc.fame) {
          acc.fame = p.fame;
          acc.famousId = p.famousId;
        }
      },
    });
    this.index.load(
      volcanoes.map((v) => ({
        type: 'Feature' as const,
        geometry: { type: 'Point' as const, coordinates: [...v.coordinates] },
        properties: { id: v.id, active: v.status === 'active' ? 1 : 0, fame: rank.get(v.id) ?? UNRANKED },
      })),
    );
  }

  /** Gruppen und einzelne Vulkane für eine Zoomstufe und einen Ausschnitt (`null` = ganze Erde), von West nach Ost. */
  items(zoom: number, bounds: MapBounds | null): MapItem[] {
    if (this.singles) return this.singlesIn(queryBox(bounds));
    const level = clusterLevel(zoom);
    return this.toItems(this.index.getClusters(queryBox(bounds), level), level);
  }

  /** Zoomstufe, auf der sich die Gruppe auflöst; über `MAX_ZOOM`, wenn ihre Vulkane fast dieselbe Position haben. */
  expansionZoom(clusterId: number): number {
    return this.index.getClusterExpansionZoom(clusterId);
  }

  /** Was beim Auflösen aus der Gruppe hervorgeht (Gruppen und Vulkane der nächsten Stufe), von West nach Ost. */
  children(clusterId: number): MapItem[] {
    const level = Math.min(MAX_ZOOM, this.expansionZoom(clusterId));
    return this.toItems(this.index.getChildren(clusterId), level);
  }

  /** Alle Vulkane der Gruppe, von West nach Ost. */
  leaves(clusterId: number): Volcano[] {
    return this.index
      .getLeaves(clusterId, Infinity)
      .map((f) => this.byId.get(f.properties.id))
      .filter((v): v is Volcano => v !== undefined)
      .sort((a, b) => a.coordinates[0] - b.coordinates[0]);
  }

  /** Ohne Gruppen: alle Vulkane im Abfragefenster (das über die Datumsgrenze reichen kann). */
  private singlesIn([west, south, east, north]: [number, number, number, number]): MapItem[] {
    const inLongitude = west <= east ? (lng: number) => lng >= west && lng <= east : (lng: number) => lng >= west || lng <= east;
    return this.singles!.filter(({ coordinates: [lng, lat] }) => lat >= south && lat <= north && inLongitude(lng)).map(
      (volcano) => ({ kind: 'volcano', key: `v:${volcano.id}`, coordinates: volcano.coordinates, volcano }),
    );
  }

  private toItems(features: (ClusterFeature<ClusterProps> | PointFeature<PointProps>)[], level: number): MapItem[] {
    const items: MapItem[] = [];
    for (const feature of features) {
      const [lng, lat] = feature.geometry.coordinates;
      const props = feature.properties as Partial<ClusterProperties & ClusterProps & PointProps>;
      if (props.cluster) {
        const famousId = props.famousId ?? null;
        items.push({
          kind: 'cluster',
          key: `c:${level}:${props.cluster_id}`,
          coordinates: [lng, lat],
          clusterId: props.cluster_id!,
          count: props.point_count!,
          active: props.active ?? 0,
          famous: famousId === null ? null : (this.byId.get(famousId) ?? null),
        });
      } else {
        const volcano = this.byId.get(props.id!);
        if (volcano) items.push({ kind: 'volcano', key: `v:${volcano.id}`, coordinates: volcano.coordinates, volcano });
      }
    }
    return items.sort((a, b) => a.coordinates[0] - b.coordinates[0]);
  }
}
