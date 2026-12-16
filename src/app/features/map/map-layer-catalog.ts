import { DOCUMENT, inject, InjectionToken, Service, signal } from '@angular/core';
import type { Feature, FeatureCollection, LineString, MultiLineString, Point } from 'geojson';
import { Localized } from '../../core/volcanoes/volcano';

/** Die zuschaltbaren Kartenebenen, in der Reihenfolge der Ebenen-Auswahl. */
export const LAYER_IDS = ['plates', 'ringOfFire'] as const;
export type LayerId = (typeof LAYER_IDS)[number];

/** Beschriftete Stelle (Plattenname) mit Namen in beiden Sprachen. */
export type LabelProperties = { id: string } & Localized;

/** Inhalt von `public/data/plates.json` (erzeugt von `scripts/prepare-plate-data.mjs`). */
export interface LayerDataFile {
  readonly meta: Readonly<Record<string, string>>;
  /** Plattengrenzen, einheitlich ohne Unterscheidung nach der Art der Plattenbewegung. */
  readonly boundaries: FeatureCollection<LineString>;
  readonly ringOfFire: Feature<MultiLineString>;
  readonly plates: FeatureCollection<Point, LabelProperties>;
}

export type LayerDataStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Lädt die Datei mit den Ebenendaten; in Tests austauschbar. */
export const MAP_LAYER_DATA_LOADER = new InjectionToken<() => Promise<LayerDataFile>>('MAP_LAYER_DATA_LOADER', {
  providedIn: 'root',
  factory: () => {
    const doc = inject(DOCUMENT);
    return async () => {
      const response = await fetch(new URL('data/plates.json', doc.baseURI));
      if (!response.ok) throw new Error(`plates.json: HTTP ${response.status}`);
      return (await response.json()) as LayerDataFile;
    };
  },
});

/**
 * Daten der Kartenebenen. Geladen wird erst, wenn jemand eine Ebene einschaltet, und dann einmal pro Sitzung. Nach
 * einem Fehler versucht der nächste Aufruf von `load()` es erneut.
 */
@Service()
export class MapLayerCatalog {
  private readonly loadData = inject(MAP_LAYER_DATA_LOADER);

  private readonly statusState = signal<LayerDataStatus>('idle');
  private readonly dataState = signal<LayerDataFile | null>(null);

  readonly status = this.statusState.asReadonly();
  readonly data = this.dataState.asReadonly();

  /** Startet das Laden, falls die Daten weder vorliegen noch gerade geladen werden. */
  load(): void {
    const status = this.statusState();
    if (status === 'loading' || status === 'ready') return;
    this.statusState.set('loading');
    this.loadData()
      .then((data) => {
        this.dataState.set(data);
        this.statusState.set('ready');
      })
      .catch(() => this.statusState.set('error'));
  }
}
