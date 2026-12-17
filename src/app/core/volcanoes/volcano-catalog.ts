import { computed, DOCUMENT, inject, InjectionToken, Service, signal } from '@angular/core';
import { LastEruption, Localized, Volcano, VolcanoStatus, VolcanoType } from './volcano';
import { FAMOUS_VOLCANOES, TOP_VOLCANOES } from './famous-volcanoes';
import { VOLCANOES } from './volcanoes';

/** Ein Datensatz in `public/data/volcanoes.json` (erzeugt von `scripts/prepare-volcano-data.mjs`). */
export interface VolcanoRecord {
  readonly id: string;
  readonly gvp: number;
  readonly name: string;
  /** Schlüssel in `countries`. */
  readonly country: string;
  readonly coordinates: readonly [number, number];
  readonly elevation: number | null;
  readonly type: VolcanoType;
  readonly status: VolcanoStatus;
  /** Jahr des letzten bekannten Ausbruchs (negativ = v. Chr.), `null` wenn unbekannt. */
  readonly lastEruption: number | null;
}

export interface VolcanoDataFile {
  readonly countries: Readonly<Record<string, Localized>>;
  readonly volcanoes: readonly VolcanoRecord[];
}

export type CatalogStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Redaktionell gepflegte Datensätze, die die GVP-Datensätze mit derselben Volcano Number ersetzen. */
const CURATED: readonly Volcano[] = [...VOLCANOES, ...FAMOUS_VOLCANOES];

/** Lädt die Datei mit allen Vulkanen; in Tests austauschbar. */
export const VOLCANO_DATA_LOADER = new InjectionToken<() => Promise<VolcanoDataFile>>('VOLCANO_DATA_LOADER', {
  providedIn: 'root',
  factory: () => {
    const doc = inject(DOCUMENT);
    return async () => {
      const response = await fetch(new URL('data/volcanoes.json', doc.baseURI));
      if (!response.ok) throw new Error(`volcanoes.json: HTTP ${response.status}`);
      return (await response.json()) as VolcanoDataFile;
    };
  },
});

function toVolcano(record: VolcanoRecord, countries: VolcanoDataFile['countries']): Volcano {
  const country = countries[record.country];
  if (!country) throw new Error(`Unbekanntes Land: ${record.country}`);
  const lastEruption: LastEruption =
    record.lastEruption === null ? { kind: 'unknown' } : { kind: 'year', year: record.lastEruption };
  return {
    id: record.id,
    gvpNumber: record.gvp,
    name: { de: record.name, en: record.name },
    country,
    coordinates: record.coordinates,
    elevation: record.elevation,
    type: record.type,
    status: record.status,
    lastEruption,
    hasDetailPage: false,
  };
}

/**
 * Führt die GVP-Daten mit den kuratierten Vulkanen (Startauswahl und weitere bekannte Vulkane) zusammen: Ein kuratierter
 * Datensatz ersetzt den GVP-Datensatz mit derselben Volcano Number (deutscher Name; bei der Startauswahl geprüfte Fakten,
 * Kurztext, Detailseite). Kuratierte Vulkane, die das GVP nicht zum Holozän zählt, werden angehängt. Ergebnis sortiert
 * von West nach Ost.
 */
export function mergeVolcanoes(data: VolcanoDataFile, curated: readonly Volcano[] = CURATED): Volcano[] {
  const byNumber = new Map(curated.map((v) => [v.gvpNumber, v]));
  const merged = data.volcanoes.map((record) => {
    const replacement = byNumber.get(record.gvp);
    if (replacement) byNumber.delete(record.gvp);
    return replacement ?? toVolcano(record, data.countries);
  });
  merged.push(...byNumber.values());
  return merged.sort((a, b) => a.coordinates[0] - b.coordinates[0]);
}

/**
 * Alle Vulkane der Karte. Bis die Daten geladen sind und falls sie sich nicht laden lassen, enthält der Katalog die 50
 * bekanntesten Vulkane. Geladen wird erst auf Anforderung und höchstens einmal pro Sitzung; nach einem Fehler startet
 * der nächste Aufruf von `load()` einen neuen Versuch.
 */
@Service()
export class VolcanoCatalog {
  private readonly loadData = inject(VOLCANO_DATA_LOADER);
  private readonly statusState = signal<CatalogStatus>('idle');
  private readonly all = signal<readonly Volcano[]>(TOP_VOLCANOES);
  private readonly index = computed(() => new Map(this.all().map((v) => [v.id, v])));

  readonly status = this.statusState.asReadonly();
  readonly volcanoes = this.all.asReadonly();

  byId(id: string): Volcano | null {
    return this.index().get(id) ?? null;
  }

  /** Startet das Laden, sofern die Daten weder laden noch schon geladen sind. */
  load(): void {
    const status = this.statusState();
    if (status === 'loading' || status === 'ready') return;
    this.statusState.set('loading');
    this.loadData()
      .then((data) => {
        this.all.set(mergeVolcanoes(data));
        this.statusState.set('ready');
      })
      .catch(() => this.statusState.set('error'));
  }
}
