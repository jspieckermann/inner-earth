import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  Injector,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { TranslationKey } from '../../core/i18n/de';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { ReducedMotionService } from '../../core/motion/reduced-motion.service';
import { Volcano, VOLCANO_TYPES } from '../../core/volcanoes/volcano';
import { TYPE_PLURAL_KEYS } from '../../core/volcanoes/volcano-format';
import { TOP_VOLCANOES } from '../../core/volcanoes/famous-volcanoes';
import { VolcanoCatalog } from '../../core/volcanoes/volcano-catalog';
import { GlobeGlow } from './globe-glow';
import { LngLat, MAP_FACTORY, ScreenOffset, visibleGlobeRadius, WEBGL_SUPPORTED, WorldMapInstance, zoomForVisibleGlobe } from './map-factory';
import { MapLabelLayer } from './map-label-layer';
import { LAYER_IDS, MapLayerCatalog } from './map-layer-catalog';
import { MapOptions } from './map-options';
import { MapStateService, MapView } from './map-state.service';
import { buildLayerOverlays, buildMapStyle, buildRelief, globeShare, INITIAL_VIEW, zoomLevel } from './map-style';
import { clusterLevel, VolcanoClusterIndex } from './volcano-cluster-index';
import { VolcanoMarkerLayer } from './volcano-marker-layer';
import { VolcanoPreview } from './volcano-preview';

type MapStatus = 'loading' | 'ready' | 'error';

/** So viel der kürzeren Kartenseite füllt der Globus beim ersten Öffnen. */
const GLOBE_SHARE_OF_SHORTER_SIDE = 0.9;
/** So klein darf der Globus beim Herauszoomen werden, gemessen an seiner Größe beim ersten Öffnen. */
const MIN_GLOBE_SHARE_OF_START = 1 / 3;
/** Ab dieser Breite (Tailwind `md`) steht die Vorschau-Karte rechts, darunter am unteren Rand. */
const WIDE_LAYOUT_PX = 768;
/** Breite der Vorschau-Karte rechts samt Abstand; der Vulkan erscheint in der Mitte der freien Fläche links davon. */
const PREVIEW_WIDTH_PX = 400;
/** Auf schmalen Bildschirmen erscheint der Vulkan auf dieser Höhe (Anteil der Kartenhöhe), über der Vorschau-Karte. */
const NARROW_TARGET_HEIGHT_SHARE = 0.22;

/** Startseite: Weltkarte als 3D-Globus mit allen Vulkanen (als Gruppen oder Marker) und Vorschau-Karte. */
@Component({
  selector: 'app-world-map',
  imports: [TranslatePipe, GlobeGlow, MapOptions, VolcanoPreview],
  host: {
    class: 'relative block h-full w-full overflow-hidden bg-basalt-950',
    '[attr.data-status]': 'status()',
    '[attr.data-zoom]': 'zoom()',
    '[attr.data-zoom-level]': 'zoomLevel()',
    // Auf Dokumentebene: Nach Klick oder Tippen auf einen Marker liegt der Fokus nicht in der Karte.
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    <h1 class="sr-only">{{ 'map.heading' | t }}</h1>

    @if (status() === 'error') {
      <div class="flex h-full items-center justify-center p-6 text-center">
        <div class="max-w-md rounded-2xl border border-basalt-700 bg-basalt-900 p-6">
          <p class="m-0 mb-2 font-display text-xl font-semibold">{{ 'map.unavailable' | t }}</p>
          <p class="m-0 text-ink-muted">{{ 'map.unavailableHint' | t }}</p>
        </div>
      </div>
    } @else {
      @if (status() === 'loading') {
        <p class="absolute inset-x-0 top-1/2 z-10 m-0 text-center text-ink-muted" role="status">
          {{ 'map.loading' | t }}
        </p>
      }

      <!-- Bedienelemente stehen im DOM vor der Karte, damit sie per Tab vor den Markern erreichbar sind. -->
      <!-- Kartenoptionen (Ansicht, Ebenen, Legende) hinter einem runden Button; das Panel scrollt bei wenig Höhe in sich und liegt über Willkommenstext und Vorschau-Karte. -->
      <div class="absolute top-3 left-3 z-20 flex max-h-[calc(100%-1.5rem)] flex-col md:top-5 md:left-5">
        <app-map-options [showClusters]="display().cluster" />
      </div>

      <div class="panel absolute top-3 right-3 z-10 flex flex-col overflow-hidden md:top-5 md:right-5">
        <button type="button" class="control" [attr.aria-label]="'map.zoomIn' | t" (click)="zoomIn()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <div class="h-px bg-basalt-700"></div>
        <button type="button" class="control" [attr.aria-label]="'map.zoomOut' | t" (click)="zoomOut()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M5 12h14" />
          </svg>
        </button>
      </div>

      @if (!state.welcomeDismissed() && !typeFilter()) {
        <section
          aria-labelledby="welcome-title"
          class="panel absolute right-3 bottom-10 left-3 z-10 py-4 pr-14 pl-4 md:right-auto md:bottom-12 md:left-5 md:w-100 md:py-5 md:pl-5"
        >
          <h2 id="welcome-title" class="m-0 mb-1.5 font-display text-lg font-semibold text-lava-300 md:text-xl">
            {{ 'map.welcomeTitle' | t }}
          </h2>
          <p class="m-0 text-sm leading-normal md:text-[15px]">{{ 'map.welcomeText' | t }}</p>
          <p class="m-0 mt-2 text-sm text-ink-subtle">{{ 'map.welcomeHint' | t }}</p>
          <button
            type="button"
            class="absolute top-1.5 right-1.5 flex size-11 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-ink-muted hover:text-ink"
            [attr.aria-label]="'map.welcomeClose' | t"
            (click)="state.dismissWelcome()"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </section>
      }

      <div
        class="absolute top-3 left-1/2 z-10 flex w-max max-w-[calc(100%-8.75rem)] -translate-x-1/2 items-center text-center text-xs text-ink-muted md:top-5 md:text-sm"
        [class.panel]="showsNotice()"
        [class.pointer-events-none]="!showsNotice()"
      >
        <!-- Immer im DOM und nie ausgeblendet, nur der Text wechselt: So sagen Screenreader den Hinweis zuverlässig an. -->
        <p class="m-0 min-w-0 flex-1 px-3 py-1.5" role="status">
          @if (status() === 'ready') {
            @if (volcanoStatusKey(); as key) {
              <span class="block">{{ key | t }}</span>
            }
            @if (filterText(); as text) {
              <span class="block font-semibold text-ink">{{ text }}</span>
            }
          }
        </p>
        @if (status() === 'ready' && typeFilter()) {
          <button
            type="button"
            class="flex size-11 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-ink-muted hover:text-ink"
            [attr.aria-label]="'map.filterClear' | t"
            (click)="clearFilter()"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        }
      </div>

      @if (selectedVolcano(); as volcano) {
        <app-volcano-preview
          class="absolute inset-x-3 bottom-10 z-10 max-h-[60%] overflow-auto md:inset-x-auto md:right-5 md:bottom-12 md:max-h-[75%] md:w-88"
          [volcano]="volcano"
          (closed)="closePreview()"
          (opened)="state.selectVolcano(null)"
        />
      }
    }

    <!-- MapLibre setzt auf seinem Container position: relative; daher füllt ein äußerer Rahmen die Fläche. -->
    <div class="absolute inset-0" [class.hidden]="status() === 'error'">
      @if (status() === 'ready' && globe(); as globe) {
        <app-globe-glow [radius]="globe.radius" [strength]="globe.share" />
      }
      <div #container class="h-full w-full"></div>
    </div>
  `,
  styleUrl: './world-map.css',
})
export class WorldMap {
  protected readonly state = inject(MapStateService);
  private readonly motion = inject(ReducedMotionService);
  private readonly i18n = inject(I18nService);
  private readonly createMap = inject(MAP_FACTORY);
  private readonly webglSupported = inject(WEBGL_SUPPORTED);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly router = inject(Router);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private readonly preview = viewChild(VolcanoPreview);
  private readonly options = viewChild(MapOptions);
  protected readonly catalog = inject(VolcanoCatalog);
  private readonly layerCatalog = inject(MapLayerCatalog);

  /** Vulkantyp aus der Adresse `/map?type=<typ>`, auf den sich die Karte beschränkt. */
  readonly type = input<string>();
  /** Gültiger Typfilter; ein unbekannter Typ setzt keinen. Einzige Quelle ist die Adresse. */
  protected readonly typeFilter = computed(() => VOLCANO_TYPES.find((type) => type === this.type()));

  protected readonly status = signal<MapStatus>('loading');
  protected readonly zoom = signal(this.state.view().zoom);
  /**
   * Größe der Kugel auf dem Bildschirm (ganze Pixel) und wie viel vom Globus zu sehen ist; `null` auf der flachen Karte.
   * Beim Drehen um die Erdachse bleibt beides gleich, sodass nichts neu gezeichnet wird.
   */
  protected readonly globe = signal<{ radius: number; share: number } | null>(null, {
    equal: (a, b) => a?.radius === b?.radius && a?.share === b?.share,
  });
  protected readonly zoomLevel = computed(() => zoomLevel(this.zoom()));
  /**
   * Was die Karte zeigt: die 50 bekanntesten Vulkane ohne Gruppen, oder – sobald „Alle Vulkane“ an ist und die Daten
   * geladen sind – alle Vulkane mit Gruppen. Während des Ladens bleiben die bekanntesten Vulkane stehen. Mit Typfilter
   * jeweils nur die Vulkane dieses Typs.
   */
  protected readonly display = computed<{ volcanoes: readonly Volcano[]; cluster: boolean }>(() => {
    const all = this.state.showAll() && this.catalog.status() === 'ready';
    const volcanoes = all ? this.catalog.volcanoes() : TOP_VOLCANOES;
    const type = this.typeFilter();
    return { volcanoes: type ? volcanoes.filter((volcano) => volcano.type === type) : volcanoes, cluster: all };
  });
  /** Das letzte Laden aller Vulkane ist gescheitert; der Hinweis bleibt, bis „Alle Vulkane“ wieder eingeschaltet wird. */
  private readonly volcanoesFailed = signal(false);
  protected readonly volcanoStatusKey = computed<TranslationKey | null>(() => {
    if (this.volcanoesFailed()) return 'map.volcanoesError';
    return this.state.showAll() && this.catalog.status() === 'loading' ? 'map.volcanoesLoading' : null;
  });
  /** Typ und Anzahl der gezeigten Vulkane; erst nach dem Laden, damit nur die endgültige Zahl angesagt wird. */
  protected readonly filterText = computed(() => {
    const type = this.typeFilter();
    if (!type || this.volcanoStatusKey() === 'map.volcanoesLoading') return null;
    return this.i18n
      .t('map.filter')
      .replace('{type}', this.i18n.t(TYPE_PLURAL_KEYS[type]))
      .replace('{count}', String(this.display().volcanoes.length));
  });
  /** Ohne Hinweis bleibt die Leiste unsichtbar stehen und lässt Klicks auf die Karte durch. */
  protected readonly showsNotice = computed(() => this.status() === 'ready' && !!(this.volcanoStatusKey() || this.typeFilter()));
  protected readonly selectedVolcano = computed(() => {
    const id = this.state.selectedVolcanoId();
    return id === null ? null : this.catalog.byId(id);
  });

  private readonly map = signal<WorldMapInstance | null>(null);
  private markers: VolcanoMarkerLayer | null = null;
  /** Plattennamen; vorhanden, sobald die Ebenen einmal zur Karte hinzugefügt wurden. */
  private labels: MapLabelLayer | null = null;
  /** Die Anzeige (Vulkanliste und ob gruppiert wird), aus der der aktuelle Index gebaut ist. */
  private indexed: { volcanoes: readonly Volcano[]; cluster: boolean } | null = null;
  /** Ganzzahlige Zoomstufe der letzten Aktualisierung; ändert sie sich während einer Bewegung, wird neu gruppiert. */
  private updatedLevel = -1;
  private updateScheduled = false;
  /** Höhe der Karte. Gemerkt, weil das Auslesen in jedem Bild einer Bewegung ein Layout aller Marker erzwingen würde. */
  private mapHeight = 0;
  private destroyed = false;
  /** Die an die Kartengröße angepasste Zoomstufe; `null`, sobald der Nutzer selbst zoomt oder ein gemerkter Ausschnitt gilt. */
  private fittedZoom: number | null = null;

  constructor() {
    afterNextRender(() => void this.initMap());

    // Wechselt die Anzeige (Modus oder geladene Daten), ersetzt ein neuer Index den bisherigen; die Kamera bleibt.
    effect(() => {
      const display = this.display();
      if (this.map() && display !== this.indexed) untracked(() => this.applyVolcanoes(display));
    });

    // Ein Typfilter soll möglichst alle Vulkane des Typs zeigen. Eine Vorschau, die nicht dazu passt, schließt.
    effect(() => {
      const type = this.typeFilter();
      if (!type) return;
      untracked(() => {
        this.state.showAll.set(true);
        if (this.selectedVolcano()?.type !== type) this.state.selectVolcano(null);
      });
    });

    // „Alle Vulkane“ an: Daten laden (einmal pro Sitzung; nach einem Fehler erneut). Aus: Eine Vorschau zu einem
    // Vulkan, der nicht zu den bekanntesten gehört, schließt, weil sein Marker verschwindet.
    effect(() => {
      const showAll = this.state.showAll();
      untracked(() => {
        if (showAll) {
          this.volcanoesFailed.set(false);
          this.catalog.load();
        } else if (!TOP_VOLCANOES.some((v) => v.id === this.state.selectedVolcanoId())) {
          this.state.selectVolcano(null);
        }
      });
    });

    // Scheitert das Laden, geht der Schalter zurück auf „aus“, und ein Hinweis erscheint.
    let previousCatalogStatus = this.catalog.status();
    effect(() => {
      const status = this.catalog.status();
      if (status === previousCatalogStatus) return;
      previousCatalogStatus = status;
      if (status === 'error') {
        untracked(() => {
          this.state.showAll.set(false);
          this.volcanoesFailed.set(true);
        });
      }
    });

    // Sobald die Karte steht und die Ebenendaten geladen sind: Ebenen einmal hinzufügen, dann nur noch ein- und ausblenden.
    effect(() => {
      const map = this.map();
      const data = this.layerCatalog.data();
      const layers = this.state.layers();
      if (!map || this.status() !== 'ready' || !data) return;
      untracked(() => {
        if (!this.labels) {
          for (const overlay of buildLayerOverlays(data)) map.addOverlay(overlay);
          this.labels = new MapLabelLayer(map, this.document, data, this.i18n.language());
        }
        for (const id of LAYER_IDS) map.setOverlayVisible(id, layers.has(id));
        this.labels.setVisible(layers.has('plates'));
      });
    });

    effect(() => {
      const language = this.i18n.language();
      untracked(() => this.labels?.setLanguage(language));
    });

    effect(() => {
      const label = this.i18n.t('map.ariaLabel');
      this.map()?.setLabel(label);
    });

    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.markers?.destroy();
      this.labels?.destroy();
      const map = this.map();
      if (map) {
        this.state.view.set(map.getView());
        map.remove();
      }
    });
  }

  /** Hebt den Typfilter auf: Die Adresse nennt keinen Typ mehr, der Ausschnitt bleibt, und der Fokus geht auf die Karte. */
  protected async clearFilter(): Promise<void> {
    await this.router.navigate(['/map'], { replaceUrl: true });
    this.focusMap();
  }

  protected zoomIn(): void {
    this.map()?.zoomIn(this.animate());
  }

  protected zoomOut(): void {
    this.map()?.zoomOut(this.animate());
  }

  /** Escape schließt zuerst die Vorschau-Karte, sonst das Auffächern. */
  protected onEscape(): void {
    if (this.state.selectedVolcanoId() !== null) this.closePreview();
    else this.markers?.closeSpread();
  }

  protected closePreview(): void {
    const volcano = this.selectedVolcano();
    if (this.state.selectedVolcanoId() === null) return;
    const focusWasInPreview = this.preview()?.hasFocus() ?? false;
    this.state.selectVolcano(null);
    // Den Fokus nur zurückgeben, wenn er in der Vorschau lag (Tastatur, Schließen-Schaltfläche), nicht nach einem
    // Klick auf die Karte: an den Marker, sonst an die Gruppe, die den Vulkan inzwischen enthält.
    if (focusWasInPreview && volcano) this.markers?.focusVolcano(volcano);
  }

  private selectVolcano(volcano: Volcano, byKeyboard: boolean): void {
    this.state.dismissWelcome();
    this.state.selectVolcano(volcano.id);
    // Nur drehen, nicht verschieben: Der Globus bleibt mittig, der Vulkan rückt neben die Vorschau-Karte.
    this.map()?.easeTo(volcano.coordinates, { animate: this.animate(), offset: this.previewOffset() });
    // Bei Tastaturbedienung den Fokus in die Vorschau-Karte holen. Ein Klick oder Tippen verschiebt den Fokus nicht;
    // ein auf der Karte zurückgebliebener Fokus (z. B. auf einer Gruppe samt Kurzinfo) wird gelöst, damit nichts sichtbar
    // markiert bleibt und Escape die Vorschau-Karte schließt.
    if (byKeyboard) afterNextRender(() => this.preview()?.focusHeading(), { injector: this.injector });
    else this.releaseMapFocus();
  }

  private releaseMapFocus(): void {
    const active = this.document.activeElement;
    if (active instanceof HTMLElement && this.container().nativeElement.contains(active)) active.blur();
  }

  private reveal(coordinates: LngLat): void {
    this.map()?.easeTo(coordinates, { animate: this.animate() });
  }

  private zoomTo(center: LngLat, zoom: number): void {
    this.map()?.easeTo(center, { animate: this.animate(), zoom });
  }

  private focusMap(): void {
    this.container().nativeElement.querySelector<HTMLElement>('canvas')?.focus();
  }

  private applyVolcanoes(display: { volcanoes: readonly Volcano[]; cluster: boolean }): void {
    this.indexed = display;
    this.markers?.setIndex(new VolcanoClusterIndex(display.volcanoes, { cluster: display.cluster }));
    this.updatedLevel = clusterLevel(this.map()?.getView().zoom ?? 0);
  }

  private updateGlobe(map: WorldMapInstance): void {
    const { center, zoom } = map.getView();
    const radius = Math.round(visibleGlobeRadius(zoom, this.mapHeight, center[1]));
    const share = globeShare(zoom);
    this.globe.set(share > 0 ? { radius, share } : null);
  }

  /**
   * Zieht den Schein sofort nach: MapLibre zeichnet die Kugel noch im selben Bild. Angular würde die Seite erst zum
   * nächsten Bild aktualisieren, und der Schein stünde beim Herauszoomen kurz zu groß um die Kugel.
   */
  private followGlobe(map: WorldMapInstance): void {
    const before = this.globe();
    this.updateGlobe(map);
    if (this.globe() !== before) this.changeDetector.detectChanges();
  }

  /** Während einer Bewegung neu gruppieren, sobald sich die ganzzahlige Zoomstufe ändert (einmal pro Frame). */
  private onMove(): void {
    const map = this.map();
    if (map) this.followGlobe(map);
    if (!map || this.updateScheduled || clusterLevel(map.getView().zoom) === this.updatedLevel) return;
    this.updateScheduled = true;
    requestAnimationFrame(() => {
      this.updateScheduled = false;
      this.updateMarkers();
    });
  }

  private updateMarkers(settled = false): void {
    const map = this.map();
    if (!map || this.destroyed) return;
    this.updatedLevel = clusterLevel(map.getView().zoom);
    this.markers?.update(settled);
  }

  /** Wohin der Vulkan rücken soll, gemessen ab der Bildmitte: in die Mitte der Fläche, die die Vorschau-Karte frei lässt. */
  private previewOffset(): ScreenOffset {
    const { clientWidth, clientHeight } = this.container().nativeElement;
    return clientWidth >= WIDE_LAYOUT_PX
      ? [-PREVIEW_WIDTH_PX / 2, 0]
      : [0, Math.round(clientHeight * (NARROW_TARGET_HEIGHT_SHARE - 0.5))];
  }

  /**
   * Beim ersten Öffnen füllt der Globus einen festen Anteil der kürzeren Kartenseite, mindestens aber die Startgröße.
   * Später zeigt die Karte den zuletzt gewählten Ausschnitt.
   */
  private startView(): MapView {
    const view = this.state.view();
    if (view !== INITIAL_VIEW) return view;
    this.fittedZoom = this.fitGlobeZoom(view.center[1]);
    return { ...view, zoom: this.fittedZoom };
  }

  /** Zoomstufe, bei der der Globus den festen Anteil der kürzeren Kartenseite füllt, mindestens aber so groß wie auf der Startzoomstufe erscheint. */
  private fitGlobeZoom(latitude: number): number {
    const { clientWidth, clientHeight } = this.container().nativeElement;
    const share = (Math.min(clientWidth, clientHeight) * GLOBE_SHARE_OF_SHORTER_SIDE) / 2;
    if (share <= 0) return INITIAL_VIEW.zoom;
    // Die Untergrenze gilt für die sichtbare Größe: Dieselbe Zoomstufe zeigt den Globus zu den Polen hin viel größer.
    const radius = Math.max(share, visibleGlobeRadius(INITIAL_VIEW.zoom, clientHeight, INITIAL_VIEW.center[1]));
    return Math.round(zoomForVisibleGlobe(radius, clientHeight, latitude) * 100) / 100;
  }

  /** Kleinste Zoomstufe (am Äquator), bei der der Globus noch den festen Anteil seiner Startgröße hat. */
  private minGlobeZoom(): number {
    const { clientHeight } = this.container().nativeElement;
    const latitude = INITIAL_VIEW.center[1];
    const startRadius = visibleGlobeRadius(this.fitGlobeZoom(latitude), clientHeight, latitude);
    return startRadius > 0 ? zoomForVisibleGlobe(startRadius * MIN_GLOBE_SHARE_OF_START, clientHeight, 0) : 0;
  }

  /** Passt den Globus und die kleinste Zoomstufe an eine neue Kartengröße an; der Globus folgt nur, solange der Nutzer nicht selbst gezoomt hat. */
  private refitGlobe(): void {
    const map = this.map();
    if (!map) return;
    // Vorher merken: Hebt die neue Grenze die Zoomstufe an, sieht das wie ein eigenes Zoomen des Nutzers aus.
    const fitted = this.fittedZoom !== null;
    map.setMinZoom(this.minGlobeZoom());
    if (!fitted) return;
    this.fittedZoom = this.fitGlobeZoom(map.getView().center[1]);
    map.setZoom(this.fittedZoom);
    this.zoom.set(this.fittedZoom);
  }

  private animate(): boolean {
    return !this.motion.reduceMotion();
  }

  private async initMap(): Promise<void> {
    if (!this.webglSupported()) {
      this.status.set('error');
      return;
    }
    let map: WorldMapInstance | undefined;
    const view = this.startView();
    const dataUrl = new URL('data/', this.document.baseURI).href;
    this.zoom.set(view.zoom);
    try {
      map = await this.createMap({
        container: this.container().nativeElement,
        style: buildMapStyle(dataUrl),
        view,
        label: this.i18n.t('map.ariaLabel'),
        reduceMotion: this.motion.reduceMotion(),
      });
      if (this.destroyed) {
        map.remove();
        return;
      }
      map.onZoomEnd((zoom) => {
        const rounded = Math.round(zoom * 100) / 100;
        this.zoom.set(rounded);
        // Hat der Nutzer selbst gezoomt, bleibt seine Zoomstufe auch bei geänderter Fenstergröße.
        if (this.fittedZoom !== null && Math.abs(rounded - this.fittedZoom) > 0.01) this.fittedZoom = null;
      });
      map.setMinZoom(this.minGlobeZoom());
      map.onResize(() => {
        this.refitGlobe();
        this.mapHeight = this.container().nativeElement.clientHeight;
        const current = this.map();
        if (current) this.updateGlobe(current);
      });
      // Nur Fehler vor dem ersten vollständigen Laden betreffen die Kartengrundlage. Spätere Fehler
      // (z. B. eine einzelne Kachel) lassen die bereits sichtbare Karte stehen.
      map.onError(() => {
        if (this.status() === 'loading') this.status.set('error');
      });
      map.onLoad(() => {
        if (this.status() !== 'loading') return;
        this.status.set('ready');
        // Erst jetzt: Fehlende oder langsame Kacheln halten den Start nicht auf und sind kein Fehler der Karte.
        map?.addRelief(buildRelief(dataUrl));
      });
      map.onMapClick(() => {
        this.options()?.close();
        this.markers?.closeSpread();
        this.closePreview();
      });
      map.onZoomStart(() => this.markers?.closeSpread());
      map.onMove(() => this.onMove());
      map.onMoveEnd(() => this.updateMarkers(true));
      this.markers = new VolcanoMarkerLayer(this.environmentInjector, map, {
        select: (volcano, byKeyboard) => this.selectVolcano(volcano, byKeyboard),
        reveal: (coordinates) => this.reveal(coordinates),
        zoomTo: (center, zoom) => this.zoomTo(center, zoom),
        focusMap: () => this.focusMap(),
      });
      this.map.set(map);
      this.mapHeight = this.container().nativeElement.clientHeight;
      this.updateGlobe(map);
      this.applyVolcanoes(this.display());
    } catch {
      // Die Karte sofort abbauen: Der Destroy-Hook kennt sie noch nicht.
      this.markers?.destroy();
      this.markers = null;
      this.map.set(null);
      map?.remove();
      this.status.set('error');
    }
  }
}
