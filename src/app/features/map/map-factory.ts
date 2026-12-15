import { InjectionToken } from '@angular/core';
import type { ProjectionSpecification, StyleSpecification } from 'maplibre-gl';
import type { MapView } from './map-state.service';

/** Schmale Schnittstelle zur Kartenbibliothek: hält die Komponente testbar (jsdom kennt kein WebGL). */
export interface WorldMapInstance {
  setProjection(projection: ProjectionSpecification): void;
  zoomIn(animate: boolean): void;
  zoomOut(animate: boolean): void;
  getView(): MapView;
  setLabel(label: string): void;
  onZoomEnd(listener: (zoom: number) => void): void;
  /** Meldet, sobald Style und Kartendaten geladen sind und die Karte sichtbar ist (sofort, falls schon geschehen). */
  onLoad(listener: () => void): void;
  onError(listener: () => void): void;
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

/** Erzeugt die echte MapLibre-Karte; die Bibliothek wird erst hier (lazy) geladen. */
export const createMapLibreMap: MapFactory = async (options) => {
  const maplibre = await import('maplibre-gl');
  const baseUrl = options.container.ownerDocument.baseURI;
  maplibre.setWorkerUrl(new URL('vendor/maplibre/maplibre-gl-worker.mjs', baseUrl).href);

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
    fadeDuration: options.reduceMotion ? 0 : 300,
    locale: { 'Map.Title': options.label },
  });
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();

  return {
    setProjection: (projection) => map.setProjection(projection),
    zoomIn: (animate) => map.zoomIn({ animate }),
    zoomOut: (animate) => map.zoomOut({ animate }),
    getView: () => {
      const { lng, lat } = map.getCenter();
      return { center: [lng, lat], zoom: map.getZoom() };
    },
    setLabel: (label) => map.getCanvas().setAttribute('aria-label', label),
    onZoomEnd: (listener) => map.on('zoomend', () => listener(map.getZoom())),
    onLoad: (listener) => (map.loaded() ? listener() : map.once('load', listener)),
    onError: (listener) => map.on('error', listener),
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
