import { Component, computed, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MapLayerPanel } from './map-layer-panel';
import { MapLegend } from './map-legend';
import { MapStateService } from './map-state.service';
import { VolcanoModeSwitch } from './volcano-mode-switch';

/**
 * Kartenoptionen: ein runder Button mit Regler-Symbol, der ein Panel mit den Abschnitten „Ansicht“, „Ebenen“ und
 * „Legende“ öffnet. Beim Öffnen der Karte ist es geschlossen. Das Panel bleibt im DOM (nur verborgen), damit die
 * Ebenen-Auswahl auch geschlossen ihre Daten nachlädt. Ein Punkt am Button zeigt, dass „Alle Vulkane“ oder eine Ebene
 * eingeschaltet ist.
 */
@Component({
  selector: 'app-map-options',
  imports: [TranslatePipe, MapLayerPanel, MapLegend, VolcanoModeSwitch],
  host: {
    class: 'flex min-h-0 flex-col items-start gap-2',
    '(keydown.escape)': 'onEscape($event)',
  },
  template: `
    <button
      #toggleButton
      type="button"
      class="fab"
      aria-controls="map-options-panel"
      [attr.aria-expanded]="open()"
      [attr.aria-label]="label()"
      (click)="toggle()"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
        <circle cx="15" cy="7" r="2.2" />
        <circle cx="9" cy="17" r="2.2" />
      </svg>
      @if (adjusted()) {
        <span class="badge" data-adjusted aria-hidden="true"></span>
      }
    </button>
    <section
      id="map-options-panel"
      class="panel min-h-0 w-80 max-w-[calc(100vw-1.5rem)] overflow-y-auto px-2 py-1.5"
      [attr.aria-label]="'map.options' | t"
      [hidden]="!open()"
    >
      <h2 class="section-title">{{ 'map.optionsView' | t }}</h2>
      <app-volcano-mode-switch />
      <div class="divider"></div>
      <h2 class="section-title">{{ 'map.layers' | t }}</h2>
      <app-map-layer-panel />
      <div class="divider"></div>
      <h2 class="section-title">{{ 'map.legend' | t }}</h2>
      <app-map-legend class="block px-1.5 pb-1.5" [showClusters]="showClusters()" />
    </section>
  `,
  styles: `
    /* Deckend: Willkommenstext und Vorschau-Karte darunter scheinen nicht durch. */
    .panel {
      background: var(--color-basalt-900);
      border: 1px solid var(--color-basalt-700);
      border-radius: 1rem;
      color: var(--color-ink);
      box-shadow: 0 8px 24px rgb(0 0 0 / 0.45);
    }
    .fab {
      position: relative;
      display: flex;
      flex: none;
      width: 3.25rem;
      height: 3.25rem;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-basalt-700);
      border-radius: 9999px;
      background: rgb(28 26 23 / 0.96);
      color: var(--color-ink);
      cursor: pointer;
      box-shadow: 0 4px 12px rgb(0 0 0 / 0.45);
    }
    .fab:hover,
    .fab[aria-expanded='true'] {
      border-color: var(--color-lava-500);
    }
    /* Markierung: Punkt mit dunklem Rand, auch ohne Farbwahrnehmung als zusätzliche Form erkennbar. */
    .badge {
      position: absolute;
      top: 0.125rem;
      right: 0.125rem;
      width: 0.875rem;
      height: 0.875rem;
      border: 2px solid var(--color-basalt-950);
      border-radius: 9999px;
      background: var(--color-lava-500);
    }
    .section-title {
      margin: 0;
      padding: 0.625rem 0.375rem 0.25rem;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--color-ink-subtle);
    }
    .divider {
      height: 1px;
      margin: 0.375rem 0;
      background: var(--color-basalt-700);
    }
  `,
})
export class MapOptions {
  private readonly state = inject(MapStateService);
  private readonly i18n = inject(I18nService);
  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('toggleButton');

  /** Zeigt die Karte Gruppen? Steuert den Eintrag „Gruppe“ der Legende. */
  readonly showClusters = input(false);

  protected readonly open = signal(false);
  /** „Alle Vulkane“ oder mindestens eine Ebene ist eingeschaltet. */
  protected readonly adjusted = computed(() => this.state.showAll() || this.state.layers().size > 0);
  protected readonly label = computed(() => this.i18n.t(this.adjusted() ? 'map.optionsAdjusted' : 'map.options'));

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  /** Schließt das Panel, ohne den Fokus zu verschieben (z. B. nach einem Klick auf die Karte). */
  close(): void {
    this.open.set(false);
  }

  /** Escape schließt das offene Panel (eine offene Erklärung einer Ebene schließt die Ebenen-Auswahl vorher selbst). */
  protected onEscape(event: Event): void {
    if (!this.open()) return;
    event.stopPropagation();
    this.open.set(false);
    this.button().nativeElement.focus();
  }
}
