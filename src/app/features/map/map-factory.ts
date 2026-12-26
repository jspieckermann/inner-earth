import { InjectionToken } from '@angular/core';
import type { GeoJSON } from 'geojson';
import type {
  CircleLayerSpecification,
  LayerSpecification,
  LineLayerSpecification,
  RasterSourceSpecification,
  StyleSpecification,
} from 'maplibre-gl';
import type { MapView } from './map-state.service';
import { MAX_ZOOM } from './map-style';

export type LngLat = readonly [number, number];
/** Verschiebung in Pixeln, x nach rechts, y nach unten. */
export type ScreenOffset = readonly [number, number];

/** Höchstens so weit (Anteil des Globusradius) rückt ein Punkt aus der Mitte, damit er nicht an den Rand der Kugel kippt. */
const MAX_OFFSET_SHARE = 0.6;

/** Nördlichste und südlichste Breite der Kartendaten (Web-Mercator); darüber hinaus wächst der Globus bei MapLibre nicht weiter. */
const MAX_SCALED_LATITUDE = 85.051129;

/**
 * Maßstab des Globus an der Breite der Kartenmitte, begrenzt wie bei MapLibre. Ohne die Grenze ginge er am Pol gegen 0
 * und der Radius gegen unendlich.
 */
function scaleAtLatitude(latitude: number): number {
  return Math.cos((Math.min(Math.abs(latitude), MAX_SCALED_LATITUDE) * Math.PI) / 180);
}

/**
 * Radius des Globus in Pixeln wie bei MapLibre: Weltgröße (512 px · 2^Zoom) / 2π, zu den Polen hin vergrößert,
 * damit die Kartenmitte im Globus und in der flachen Karte gleich groß erscheint.
 */
export function globeRadius(zoom: number, latitude: number): number {
  return (512 * 2 ** zoom) / (2 * Math.PI) / scaleAtLatitude(latitude);
}

/** Umkehrung von `globeRadius`: die Zoomstufe, bei der der Globus den gewünschten Radius hat. */
export function zoomForGlobeRadius(radius: number, latitude: number): number {
  return Math.log2((radius * 2 * Math.PI * scaleAtLatitude(latitude)) / 512);
}

/** Abstand der Kamera zur Kartenmitte je Pixel Kartenhöhe bei MapLibres Standard-Blickwinkel (0,5 / tan(36,87° / 2)). */
const CAMERA_DISTANCE_PER_HEIGHT = 1.5;

/** Radius, mit dem der Globus auf dem Bildschirm erscheint: durch die Perspektive kleiner als `globeRadius`. */
export function visibleGlobeRadius(zoom: number, mapHeight: number, latitude: number): number {
  const r = globeRadius(zoom, latitude);
  const d = mapHeight * CAMERA_DISTANCE_PER_HEIGHT;
  return d > 0 ? (d * r) / Math.sqrt(d * d + 2 * d * r) : 0;
}

/**
 * Umkehrung davon: Zoomstufe, bei der der Globus auf dem Bildschirm den gewünschten Radius hat. Durch die Perspektive erscheint
 * die Kugel kleiner als `globeRadius`: Aus Kameraabstand d wirkt der Radius r als a = d·r / √(d² + 2·d·r).
 * Nach r aufgelöst: r = (a² + a·√(a² + d²)) / d.
 */
export function zoomForVisibleGlobe(visibleRadius: number, mapHeight: number, latitude: number): number {
  const a = visibleRadius;
  const d = mapHeight * CAMERA_DISTANCE_PER_HEIGHT;
  return zoomForGlobeRadius((a * a + a * Math.hypot(a, d)) / d, latitude);
}

/** Kürzt eine Verschiebung auf einen Teil des Globusradius. */
export function limitToGlobe(offset: ScreenOffset, zoom: number, latitude: number): ScreenOffset {
  const radius = globeRadius(zoom, latitude);
  const length = Math.hypot(offset[0], offset[1]);
  const limit = radius * MAX_OFFSET_SHARE;
  if (length <= limit) return offset;
  const scale = limit / length;
  return [offset[0] * scale, offset[1] * scale];
}

/** Sichtbarer Kartenausschnitt in Grad. */
export interface MapBounds {
  west: number;
  south: number;
  east: number;
  north: number;
}

/** Ein Marker auf der Karte. */
export interface MapMarkerHandle {
  /** Sichtbar heißt: nicht hinter dem Globus verdeckt und im angezeigten Kartenausschnitt. */
  isVisible(): boolean;
  remove(): void;
}

/** Ein Layer einer Zusatzebene; die Quelle setzt `addOverlay`. */
export type OverlayLayer = Omit<LineLayerSpecification, 'source'> | Omit<CircleLayerSpecification, 'source'>;

/** Zusatzebene über der Kartengrundlage: eine GeoJSON-Quelle mit Quellenangabe und ihren Layern (unten zuerst). */
export interface MapOverlay {
  readonly id: string;
  readonly data: GeoJSON;
  /** Erscheint in der Quellenangabe der Karte, solange ein Layer der Ebene sichtbar ist. */
  readonly attribution: string;
  readonly layers: readonly OverlayLayer[];
}

/** Relief als Bildkacheln. */
export interface MapRelief {
  readonly source: RasterSourceSpecification;
  /** Layer, unter dem das Relief liegt. */
  readonly below: string;
  /** Flächen-Layer, den das Relief verdeckt: Er wird nur gezeichnet, solange Kacheln laden oder fehlen. */
  readonly covers: string;
}

/** Schmale Schnittstelle zur Kartenbibliothek: hält die Komponente testbar (jsdom kennt kein WebGL). */
export interface WorldMapInstance {
  /**
   * Setzt ein eigenes Element als Marker; hinter dem Globus verdeckte Marker werden unsichtbar. `offset` verschiebt
   * das Element in Pixeln, z. B. beim Auffächern.
   */
  addMarker(lngLat: LngLat, element: HTMLElement, options?: { offset?: ScreenOffset }): MapMarkerHandle;
  /**
   * Dreht den Globus, bis der Punkt vorne liegt. Der Globus selbst bleibt mittig; `offset` (Pixel ab Bildmitte)
   * legt fest, wo der Punkt danach erscheint, z. B. neben einer Vorschau-Karte. Mit `zoom` wird zugleich gezoomt.
   */
  easeTo(center: LngLat, options: { animate: boolean; offset?: ScreenOffset; zoom?: number }): void;
  /** Sichtbarer Ausschnitt (in der flachen Darstellung aussagekräftig). */
  getBounds(): MapBounds;
  /** Meldet jede Kamerabewegung (Verschieben, Zoomen), auch während sie läuft. */
  onMove(listener: () => void): void;
  /** Meldet das Ende einer Kamerabewegung. */
  onMoveEnd(listener: () => void): void;
  /** Meldet den Beginn eines Zoomvorgangs. */
  onZoomStart(listener: () => void): void;
  /** Klick auf eine freie Stelle der Karte: nicht nach einem Ziehen und nicht auf einem Marker. */
  onMapClick(listener: () => void): void;
  zoomIn(animate: boolean): void;
  zoomOut(animate: boolean): void;
  /** Setzt die Zoomstufe ohne Animation. */
  setZoom(zoom: number): void;
  /**
   * Begrenzt das Herauszoomen; liegt die Karte darunter, zoomt sie sofort heran. Der Wert gilt am Äquator: Zu den Polen hin
   * passt MapLibre ihn an, sodass der Globus überall gleich klein werden darf.
   */
  setMinZoom(zoom: number): void;
  getView(): MapView;
  setLabel(label: string): void;
  onZoomEnd(listener: (zoom: number) => void): void;
  /** Meldet, wenn sich die Größe der Karte geändert hat (z. B. Fenstergröße). */
  onResize(listener: () => void): void;
  /** Meldet, sobald Style und Kartendaten geladen sind und die Karte sichtbar ist (sofort, falls schon geschehen). */
  onLoad(listener: () => void): void;
  onError(listener: () => void): void;
  /** Hängt das Relief ein und blendet seine Kacheln weich ein. Erst nach `onLoad`, damit es den Start nicht verzögert. */
  addRelief(relief: MapRelief): void;
  /** Fügt eine Zusatzebene über allen bisherigen Layern hinzu, zunächst unsichtbar (nur einmal je `id`). Erst nach `onLoad`. */
  addOverlay(overlay: MapOverlay): void;
  /** Blendet alle Layer einer Zusatzebene ein oder aus. */
  setOverlayVisible(id: string, visible: boolean): void;
  remove(): void;
}

export interface MapCreateOptions {
  container: HTMLElement;
  style: StyleSpecification;
  view: MapView;
  label: string;
  reduceMotion: boolean;
}

export type MapFactory = (options: MapCreateOptions) => Promise<WorldMapInstance>;

/** Dauer, über die Kacheln und Beschriftungen einblenden. */
const FADE_MS = 300;

/** Erzeugt die echte MapLibre-Karte; die Bibliothek wird erst hier (lazy) geladen. */
export const createMapLibreMap: MapFactory = async (options) => {
  const maplibre = await import('maplibre-gl');
  const baseUrl = options.container.ownerDocument.baseURI;
  maplibre.setWorkerUrl(new URL('vendor/maplibre/maplibre-gl-worker.mjs', baseUrl).href);

  const fadeDuration = options.reduceMotion ? 0 : FADE_MS;
  const map = new maplibre.Map({
    container: options.container,
    style: options.style,
    center: options.view.center,
    zoom: options.view.zoom,
    attributionControl: { compact: false },
    dragRotate: false,
    pitchWithRotate: false,
    touchPitch: false,
    maxPitch: 0,
    maxZoom: MAX_ZOOM,
    fadeDuration,
    locale: { 'Map.Title': options.label },
  });
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  /** Layer-IDs je Zusatzebene. */
  const overlays = new Map<string, readonly string[]>();

  return {
    addMarker: (lngLat, element, markerOptions) => {
      const offset = markerOptions?.offset;
      const marker = new maplibre.Marker({ element, opacityWhenCovered: '0', ...(offset ? { offset: [...offset] } : {}) })
        .setLngLat([...lngLat])
        .addTo(map);
      return {
        isVisible: () => {
          if (element.classList.contains('maplibregl-marker-covered')) return false;
          const { x, y } = map.project([...lngLat]);
          const container = map.getContainer();
          return x >= 0 && y >= 0 && x <= container.clientWidth && y <= container.clientHeight;
        },
        remove: () => marker.remove(),
      };
    },
    easeTo: (center, { animate, offset = [0, 0], zoom }) =>
      map.easeTo({
        center: [...center],
        animate,
        offset: [...limitToGlobe(offset, zoom ?? map.getZoom(), center[1])],
        ...(zoom === undefined ? {} : { zoom }),
      }),
    getBounds: () => {
      const bounds = map.getBounds();
      return { west: bounds.getWest(), south: bounds.getSouth(), east: bounds.getEast(), north: bounds.getNorth() };
    },
    onMove: (listener) => map.on('move', listener),
    onMoveEnd: (listener) => map.on('moveend', listener),
    onZoomStart: (listener) => map.on('zoomstart', listener),
    onMapClick: (listener) =>
      map.on('click', ({ originalEvent: { target } }) => {
        const onMarker = target instanceof Element && target.closest('.maplibregl-marker') !== null;
        if (!onMarker) listener();
      }),
    zoomIn: (animate) => map.zoomIn({ animate }),
    zoomOut: (animate) => map.zoomOut({ animate }),
    setZoom: (zoom) => map.setZoom(zoom),
    setMinZoom: (zoom) => map.setMinZoom(zoom),
    getView: () => {
      const { lng, lat } = map.getCenter();
      return { center: [lng, lat], zoom: map.getZoom() };
    },
    setLabel: (label) => map.getCanvas().setAttribute('aria-label', label),
    onZoomEnd: (listener) => map.on('zoomend', () => listener(map.getZoom())),
    onResize: (listener) => map.on('resize', listener),
    onLoad: (listener) => (map.loaded() ? listener() : map.once('load', listener)),
    onError: (listener) => map.on('error', listener),
    addRelief: ({ source, below, covers }) => {
      let incomplete = false;
      let covered = false;
      const setCovered = (value: boolean) => {
        if (value === covered) return;
        covered = value;
        map.setPaintProperty(covers, 'fill-opacity', value ? 0 : 1);
      };
      // Spart auf langsamen Geräten das Zeichnen einer Fläche, die niemand sieht
      map.on('idle', () => setCovered(!incomplete));
      map.on('sourcedataloading', ({ sourceId, tile }) => {
        if (sourceId === 'relief' && tile) setCovered(false);
      });
      const reportGap = (sourceId: string | undefined) => {
        if (sourceId !== 'relief') return;
        incomplete = true;
        setCovered(false);
      };
      map.on('error', (event) => reportGap((event as { sourceId?: string }).sourceId));
      // Eine fehlende Datei (404) meldet MapLibre nicht als Fehler, sondern nur am Zustand der Kachel
      map.on('sourcedata', ({ sourceId, tile }) => {
        if ((tile as { state?: string } | undefined)?.state === 'errored') reportGap(sourceId);
      });
      map.addSource('relief', source);
      map.addLayer({ id: 'relief', type: 'raster', source: 'relief', paint: { 'raster-fade-duration': fadeDuration } }, below);
    },
    addOverlay: ({ id, data, attribution, layers }) => {
      if (overlays.has(id)) return;
      map.addSource(id, { type: 'geojson', data, attribution });
      for (const layer of layers) {
        map.addLayer({ ...layer, source: id, layout: { ...layer.layout, visibility: 'none' } } as LayerSpecification);
      }
      overlays.set(id, layers.map((l) => l.id));
    },
    setOverlayVisible: (id, visible) => {
      for (const layer of overlays.get(id) ?? []) map.setLayoutProperty(layer, 'visibility', visible ? 'visible' : 'none');
    },
    remove: () => map.remove(),
  };
};

export const MAP_FACTORY = new InjectionToken<MapFactory>('MAP_FACTORY', {
  providedIn: 'root',
  factory: () => createMapLibreMap,
});

/** Prüft, ob der Browser WebGL bietet (Voraussetzung für die interaktive Karte). */
export function isWebGLSupported(doc: Document = document): boolean {
  try {
    const canvas = doc.createElement('canvas');
    return !!(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export const WEBGL_SUPPORTED = new InjectionToken<() => boolean>('WEBGL_SUPPORTED', {
  providedIn: 'root',
  factory: () => isWebGLSupported,
});
