import {
  afterNextRender,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { SettingsService } from '../../core/settings/settings.service';
import { MAP_FACTORY, WEBGL_SUPPORTED, WorldMapInstance } from './map-factory';
import { MapStateService } from './map-state.service';
import { buildMapStyle, MapMode, projectionFor } from './map-style';

type MapStatus = 'loading' | 'ready' | 'error';

/** Startseite: Weltkarte als 3D-Globus oder flache Karte, noch ohne Vulkan-Marker. */
@Component({
  selector: 'app-world-map',
  imports: [TranslatePipe],
  host: {
    class: 'relative block h-full w-full overflow-hidden bg-basalt-950',
    '[attr.data-projection]': 'mode()',
    '[attr.data-status]': 'status()',
    '[attr.data-zoom]': 'zoom()',
  },
  template: `
    <h1 class="sr-only">{{ 'map.heading' | t }}</h1>

    <!-- MapLibre setzt auf seinem Container position: relative; daher füllt ein äußerer Rahmen die Fläche. -->
    <div class="absolute inset-0" [class.hidden]="status() === 'error'">
      <div #container class="h-full w-full"></div>
    </div>

    @if (status() === 'error') {
      <div class="flex h-full items-center justify-center p-6 text-center">
        <div class="max-w-md rounded-2xl border border-basalt-700 bg-basalt-900 p-6">
          <p class="m-0 mb-2 font-display text-xl font-semibold">{{ 'map.unavailable' | t }}</p>
          <p class="m-0 text-ink-muted">{{ 'map.unavailableHint' | t }}</p>
        </div>
      </div>
    } @else {
      @if (status() === 'loading') {
        <p class="absolute inset-x-0 top-1/2 m-0 text-center text-ink-muted" role="status">
          {{ 'map.loading' | t }}
        </p>
      }

      <div
        role="group"
        [attr.aria-label]="'map.viewToggle' | t"
        class="panel absolute top-3 left-3 flex gap-1 p-1 md:top-5 md:left-5"
      >
        @for (option of modeOptions; track option.mode) {
          <button
            type="button"
            class="toggle"
            [attr.aria-pressed]="mode() === option.mode"
            (click)="setMode(option.mode)"
          >
            {{ option.labelKey | t }}
          </button>
        }
      </div>

      <div class="panel absolute top-3 right-3 flex flex-col overflow-hidden md:top-5 md:right-5">
        <button type="button" class="zoom" [attr.aria-label]="'map.zoomIn' | t" (click)="zoomIn()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <div class="h-px bg-basalt-700"></div>
        <button type="button" class="zoom" [attr.aria-label]="'map.zoomOut' | t" (click)="zoomOut()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M5 12h14" />
          </svg>
        </button>
      </div>

      @if (!state.welcomeDismissed()) {
        <section
          aria-labelledby="welcome-title"
          class="panel absolute right-3 bottom-10 left-3 py-4 pr-14 pl-4 md:right-auto md:bottom-12 md:left-5 md:w-100 md:py-5 md:pl-5"
        >
          <h2 id="welcome-title" class="m-0 mb-1.5 font-display text-lg font-semibold text-lava-300 md:text-xl">
            {{ 'map.welcomeTitle' | t }}
          </h2>
          <p class="m-0 text-sm leading-normal md:text-[15px]">{{ 'map.welcomeText' | t }}</p>
          <button
            type="button"
            class="absolute top-1.5 right-1.5 flex size-11 items-center justify-center rounded-lg text-ink-muted hover:text-ink"
            [attr.aria-label]="'map.welcomeClose' | t"
            (click)="state.dismissWelcome()"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </section>
      }
    }
  `,
  styles: `
    .panel {
      background: rgb(28 26 23 / 0.94);
      border: 1px solid var(--color-basalt-700);
      border-radius: 0.75rem;
      color: var(--color-ink);
    }
    .toggle {
      min-height: 2.75rem;
      padding: 0 0.875rem;
      border: 0;
      border-radius: 0.5625rem;
      background: transparent;
      color: var(--color-ink);
      font: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
    }
    .toggle[aria-pressed='true'] {
      background: var(--color-lava-500);
      color: var(--color-basalt-950);
      font-weight: 600;
    }
    .zoom {
      display: flex;
      width: 3rem;
      height: 3rem;
      align-items: center;
      justify-content: center;
      border: 0;
      background: transparent;
      color: var(--color-ink);
      cursor: pointer;
    }
    .zoom:hover,
    .toggle:hover:not([aria-pressed='true']) {
      background: var(--color-basalt-800);
    }
  `,
})
export class WorldMap {
  protected readonly state = inject(MapStateService);
  private readonly i18n = inject(I18nService);
  private readonly settings = inject(SettingsService);
  private readonly createMap = inject(MAP_FACTORY);
  private readonly webglSupported = inject(WEBGL_SUPPORTED);
  private readonly document = inject(DOCUMENT);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');

  protected readonly modeOptions = [
    { mode: 'globe', labelKey: 'map.globe' },
    { mode: 'flat', labelKey: 'map.flat' },
  ] as const;

  protected readonly mode = this.state.mode;
  protected readonly status = signal<MapStatus>('loading');
  protected readonly zoom = signal(this.state.view().zoom);

  private readonly map = signal<WorldMapInstance | null>(null);
  private destroyed = false;

  constructor() {
    afterNextRender(() => void this.initMap());

    effect(() => {
      const mode = this.mode();
      const map = this.map();
      if (map) untracked(() => map.setProjection(projectionFor(mode)));
    });

    effect(() => {
      const label = this.i18n.t('map.ariaLabel');
      this.map()?.setLabel(label);
    });

    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      const map = this.map();
      if (map) {
        this.state.view.set(map.getView());
        map.remove();
      }
    });
  }

  protected setMode(mode: MapMode): void {
    this.mode.set(mode);
  }

  protected zoomIn(): void {
    this.map()?.zoomIn(!this.settings.reduceMotion());
  }

  protected zoomOut(): void {
    this.map()?.zoomOut(!this.settings.reduceMotion());
  }

  private async initMap(): Promise<void> {
    if (!this.webglSupported()) {
      this.status.set('error');
      return;
    }
    try {
      const map = await this.createMap({
        container: this.container().nativeElement,
        style: buildMapStyle(this.mode(), new URL('data/', this.document.baseURI).href),
        view: this.state.view(),
        label: this.i18n.t('map.ariaLabel'),
        reduceMotion: this.settings.reduceMotion(),
      });
      if (this.destroyed) {
        map.remove();
        return;
      }
      map.onZoomEnd((zoom) => this.zoom.set(Math.round(zoom * 100) / 100));
      // Nur Fehler vor dem ersten vollständigen Laden betreffen die Kartengrundlage. Spätere Fehler
      // (z. B. eine einzelne Kachel) lassen die bereits sichtbare Karte stehen.
      map.onError(() => {
        if (this.status() === 'loading') this.status.set('error');
      });
      map.onLoad(() => {
        if (this.status() === 'loading') this.status.set('ready');
      });
      this.map.set(map);
    } catch {
      this.status.set('error');
    }
  }
}
