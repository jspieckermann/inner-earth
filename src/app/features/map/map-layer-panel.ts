import { Component, computed, effect, ElementRef, inject, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationKey } from '../../core/i18n/de';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { ExplainedText } from '../../shared/explained-text';
import { LAYER_IDS, LayerId, MapLayerCatalog } from './map-layer-catalog';
import { MapStateService } from './map-state.service';

interface LayerEntry {
  readonly id: LayerId;
  readonly nameKey: TranslationKey;
  readonly textKey: TranslationKey;
  /** Abschnitt im Kapitel „Wie entsteht ein Vulkan?“. */
  readonly fragment: string;
}

const ENTRIES: Record<LayerId, Omit<LayerEntry, 'id'>> = {
  plates: { nameKey: 'map.layer.plates', textKey: 'map.layerText.plates', fragment: 'plate-tectonics' },
  ringOfFire: { nameKey: 'map.layer.ringOfFire', textKey: 'map.layerText.ringOfFire', fragment: 'subduction' },
};

/**
 * Ebenen-Auswahl als Abschnitt der Kartenoptionen: je Ebene ein Schalter (`role="switch"`, Leertaste ohne eigenen Code) mit
 * Musterbild und ein Info-Symbol, das eine kurze Erklärung aufklappt. Schaltet die Ebenen im Sitzungszustand und
 * stößt das Laden der Ebenendaten an; lassen sie sich nicht laden, stehen alle Schalter wieder auf „aus“.
 */
@Component({
  selector: 'app-map-layer-panel',
  imports: [TranslatePipe, RouterLink, ExplainedText],
  host: { '(keydown.escape)': 'closeInfo($event)' },
  template: `
    <ul class="m-0 flex list-none flex-col gap-0.5 p-0 text-sm">
      @for (layer of layers; track layer.id) {
        <li>
          <div class="flex items-center gap-1">
            <label class="flex min-h-11 flex-1 cursor-pointer items-center gap-2.5 px-1.5">
              <input
                type="checkbox"
                role="switch"
                [checked]="active().has(layer.id)"
                [attr.aria-busy]="loading(layer.id)"
                [attr.data-layer]="layer.id"
                (change)="toggle(layer.id, $any($event.target).checked)"
              />
              <svg class="swatch" width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
                @switch (layer.id) {
                  @case ('plates') {
                    <path d="M1 12 9 6l6 4 12-7" stroke="#fff4dc" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="4.2 2.8" stroke-linecap="butt" />
                  }
                  @case ('ringOfFire') {
                    <path d="M2 13C8 3 20 3 26 13" stroke="#ff6fb5" stroke-opacity="0.45" stroke-width="7" />
                    <path d="M2 13C8 3 20 3 26 13" stroke="#ffb3d9" stroke-width="1.2" />
                  }
                }
              </svg>
              <span class="flex-1">
                {{ layer.nameKey | t }}
                @if (loading(layer.id)) {
                  <span class="block text-xs text-ink-subtle">{{ 'map.layerLoading' | t }}</span>
                }
              </span>
            </label>
            <button
              type="button"
              class="info"
              [attr.aria-label]="infoLabel(layer.nameKey)"
              [attr.aria-expanded]="openInfo() === layer.id"
              [attr.aria-controls]="'layer-info-' + layer.id"
              [attr.data-info]="layer.id"
              (click)="toggleInfo(layer.id)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v6M12 7.5v.01" />
              </svg>
            </button>
          </div>
          <div [id]="'layer-info-' + layer.id" class="mx-1.5 mb-2 rounded-lg bg-basalt-800 p-3" [hidden]="openInfo() !== layer.id">
            <p class="m-0 mb-2 leading-snug">
              <!-- Erst beim Öffnen: Die Karte soll das Glossar nicht schon beim Start laden. -->
              @if (openInfo() === layer.id) {
                <app-explained-text [text]="[layer.textKey | t]" format="inline" />
              }
            </p>
            <a routerLink="/knowledge/how-volcanoes-form" [fragment]="layer.fragment">{{ 'map.layerMore' | t }}</a>
          </div>
        </li>
      }
    </ul>
    <p class="m-0 px-1.5 text-xs text-ink-muted empty:hidden" [class.pb-2]="statusKey()" role="status">
      @if (statusKey(); as key) {
        {{ key | t }}
      }
    </p>
  `,
  styles: `
    .swatch {
      flex: none;
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
      background: #0f3354;
      border-radius: 0.25rem;
    }
    .info {
      display: flex;
      flex: none;
      width: 2.75rem;
      height: 2.75rem;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 0.5rem;
      background: transparent;
      color: var(--color-ink-muted);
      cursor: pointer;
    }
    .info:hover,
    .info[aria-expanded='true'] {
      background: var(--color-basalt-800);
      color: var(--color-ink);
    }
  `,
})
export class MapLayerPanel {
  private readonly state = inject(MapStateService);
  private readonly catalog = inject(MapLayerCatalog);
  private readonly i18n = inject(I18nService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly layers: readonly LayerEntry[] = LAYER_IDS.map((id) => ({ id, ...ENTRIES[id] }));
  protected readonly active = this.state.layers;
  protected readonly openInfo = signal<LayerId | null>(null);
  /** Das letzte Laden ist gescheitert; der Hinweis bleibt, bis wieder eine Ebene eingeschaltet wird. */
  private readonly failed = signal(false);

  protected readonly statusKey = computed<TranslationKey | null>(() => {
    if (this.failed()) return 'map.layerError';
    return this.catalog.status() === 'loading' && this.active().size > 0 ? 'map.layerLoadingStatus' : null;
  });

  constructor() {
    // Eingeschaltete Ebenen aus der Sitzung brauchen ihre Daten (falls sie noch nicht geladen sind).
    if (this.state.layers().size > 0) this.catalog.load();

    let previous = this.catalog.status();
    effect(() => {
      const status = this.catalog.status();
      if (status === previous) return;
      previous = status;
      if (status === 'error') {
        untracked(() => {
          this.state.clearLayers();
          this.failed.set(true);
          // Scheitert das Laden vor der nächsten Aktualisierung, sieht die Bindung keine Änderung: Schalter direkt zurücksetzen.
          this.host.nativeElement.querySelectorAll<HTMLInputElement>('input[role="switch"]').forEach((input) => (input.checked = false));
        });
      }
    });
  }

  protected loading(id: LayerId): boolean {
    return this.catalog.status() === 'loading' && this.active().has(id);
  }

  protected toggle(id: LayerId, on: boolean): void {
    this.state.setLayer(id, on);
    if (!on) return;
    this.failed.set(false);
    this.catalog.load();
  }

  protected infoLabel(nameKey: TranslationKey): string {
    return this.i18n.t('map.layerInfo').replace('{layer}', this.i18n.t(nameKey));
  }

  protected toggleInfo(id: LayerId): void {
    this.openInfo.update((open) => (open === id ? null : id));
  }

  /** Escape schließt die offene Erklärung und gibt den Fokus an ihr Info-Symbol zurück. */
  protected closeInfo(event: Event): void {
    const id = this.openInfo();
    if (id === null) return;
    event.stopPropagation();
    this.openInfo.set(null);
    this.host.nativeElement.querySelector<HTMLButtonElement>(`button[data-info="${id}"]`)?.focus();
  }
}
