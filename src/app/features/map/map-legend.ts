import { Component, input } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { VOLCANO_TYPES, VolcanoStatus } from '../../core/volcanoes/volcano';
import { STATUS_HINT_KEYS, STATUS_KEYS, TYPE_KEYS } from '../../core/volcanoes/volcano-format';
import { VolcanoSymbol } from '../../shared/volcano-symbol';

const STATUSES: readonly VolcanoStatus[] = ['active', 'dozing', 'sleeping'];

/**
 * Legende als Abschnitt der Kartenoptionen: Aktivitätsstufen (Farbe und Form, mit ihrer Regel) und Hervorhebung der
 * Detailseiten sofort, die Typsymbole aufklappbar, die Gruppe nur, solange die Karte Gruppen zeigt.
 */
@Component({
  selector: 'app-map-legend',
  imports: [TranslatePipe, VolcanoSymbol],
  template: `
    <div class="flex flex-col gap-3 text-sm">
      <div>
        <h3 class="m-0 mb-1.5 text-xs font-semibold text-ink-muted">{{ 'map.legendStatus' | t }}</h3>
        <ul class="m-0 flex list-none flex-col gap-1.5 p-0">
          @for (status of statuses; track status) {
            <li class="flex items-start gap-2.5">
              <app-volcano-symbol class="mt-0.5" [status]="status" [size]="20" />
              <span>
                <span class="font-semibold">{{ statusKeys[status] | t }}</span>&ngsp;
                <span class="block text-xs leading-snug text-ink-subtle">{{ statusHintKeys[status] | t }}</span>
              </span>
            </li>
          }
        </ul>
      </div>
      <div>
        <h3 class="m-0 mb-1.5 text-xs font-semibold text-ink-muted">{{ 'map.legendDetail' | t }}</h3>
        <ul class="m-0 list-none p-0">
          <li class="flex items-start gap-2.5">
            <app-volcano-symbol class="mt-0.5" type="stratovolcano" status="active" [size]="24" [detail]="true" />
            <span class="block text-xs leading-snug text-ink-subtle">{{ 'map.legendDetailHint' | t }}</span>
          </li>
        </ul>
      </div>
      @if (showClusters()) {
        <div data-legend-group>
          <h3 class="m-0 mb-1.5 text-xs font-semibold text-ink-muted">{{ 'map.legendGroup' | t }}</h3>
          <ul class="m-0 list-none p-0">
            <li class="flex items-start gap-2.5">
              <span class="group-example" aria-hidden="true"><span>12</span></span>
              <span class="block text-xs leading-snug text-ink-subtle">{{ 'map.legendGroupHint' | t }}</span>
            </li>
          </ul>
        </div>
      }
      <details>
        <summary class="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
          <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
          {{ 'map.legendAllSymbols' | t }}
        </summary>
        <h3 class="m-0 mb-1.5 text-xs font-semibold text-ink-muted">{{ 'map.legendType' | t }}</h3>
        <ul class="m-0 flex list-none flex-col gap-1.5 p-0">
          @for (type of types; track type) {
            <li class="flex items-center gap-2.5">
              <app-volcano-symbol [type]="type" [size]="20" />{{ typeKeys[type] | t }}
            </li>
          }
        </ul>
      </details>
    </div>
  `,
  styles: `
    summary {
      list-style: none;
    }
    /* Beispielgruppe wie auf der Karte: Kreis mit Anzahl, roter Ring für »mindestens einer aktiv«. */
    .group-example {
      display: grid;
      flex: none;
      place-items: center;
      width: 36px;
      height: 36px;
      border: 3px solid var(--color-ember-600);
      border-radius: 9999px;
    }
    .group-example > span {
      display: grid;
      place-items: center;
      width: 26px;
      height: 26px;
      box-sizing: border-box;
      border: 2px solid var(--color-ink);
      border-radius: 9999px;
      background: rgb(28 26 23 / 0.92);
      font-size: 0.6875rem;
      font-weight: 700;
    }
    summary::-webkit-details-marker {
      display: none;
    }
    details[open] .chevron {
      transform: rotate(90deg);
    }
  `,
})
export class MapLegend {
  /** Zeigt die Karte Gruppen (Modus „Alle Vulkane“)? Nur dann erklärt die Legende sie. */
  readonly showClusters = input(false);

  protected readonly statuses = STATUSES;
  protected readonly types = VOLCANO_TYPES;
  protected readonly statusKeys = STATUS_KEYS;
  protected readonly statusHintKeys = STATUS_HINT_KEYS;
  protected readonly typeKeys = TYPE_KEYS;
}
