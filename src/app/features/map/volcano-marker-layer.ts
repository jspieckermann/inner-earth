import { ApplicationRef, ComponentRef, createComponent, DOCUMENT, EnvironmentInjector, Type } from '@angular/core';
import { Volcano } from '../../core/volcanoes/volcano';
import { LngLat, MapMarkerHandle, ScreenOffset, WorldMapInstance } from './map-factory';
import { GLOBE_TO_FLAT_END_ZOOM, MAX_ZOOM } from './map-style';
import { ClusterItem, MapItem, VolcanoClusterIndex } from './volcano-cluster-index';
import { VolcanoCluster } from './volcano-cluster';
import { VolcanoMarker } from './volcano-marker';

export interface VolcanoLayerEvents {
  /** Ein Vulkan wurde ausgewählt (Klick, Tippen, Enter, Leertaste); `byKeyboard` bei Enter oder Leertaste. */
  select(volcano: Volcano, byKeyboard: boolean): void;
  /** Ein fokussiertes Element liegt verdeckt oder außerhalb: Die Karte soll sich darauf ausrichten. */
  reveal(coordinates: LngLat): void;
  /** Eine Gruppe soll sich auflösen: Die Karte soll auf den Punkt zoomen. */
  zoomTo(center: LngLat, zoom: number): void;
  /** Kein passendes Element für den Fokus gefunden: Fokus auf die Karte. */
  focusMap(): void;
}

interface Entry {
  readonly item: MapItem;
  readonly ref: ComponentRef<VolcanoMarker | VolcanoCluster>;
  readonly host: HTMLElement;
  readonly handle: MapMarkerHandle;
}

interface Spread {
  readonly cluster: ClusterItem;
  readonly markers: Entry[];
  readonly lines: MapMarkerHandle;
}

/** Abstand der aufgefächerten Marker von der gemeinsamen Position in Pixeln (wächst mit der Anzahl). */
function spreadRadius(count: number): number {
  return Math.max(40, count * 9);
}

/** Pixelversatz des i-ten von n aufgefächerten Markern, im Uhrzeigersinn ab oben. */
export function spreadOffset(i: number, n: number): ScreenOffset {
  const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
  const r = spreadRadius(n);
  return [Math.round(Math.cos(angle) * r), Math.round(Math.sin(angle) * r)];
}

/**
 * Ebene der Vulkane auf der Karte: zeigt je nach Zoomstufe Gruppen und einzelne Marker. Bei jeder Aktualisierung wird
 * der Soll-Zustand aus dem Index mit den vorhandenen Elementen abgeglichen: Vorhandene bleiben (der Fokus bleibt
 * stehen), neue kommen hinzu, überzählige werden entfernt. Die Elemente stehen im DOM von West nach Ost
 * (Tab-Reihenfolge); das fokussierte Element wird dabei nie verschoben.
 */
export class VolcanoMarkerLayer {
  private readonly appRef: ApplicationRef;
  private readonly doc: Document;
  private readonly entries = new Map<string, Entry>();
  private index: VolcanoClusterIndex | null = null;
  private spread: Spread | null = null;
  /** Nach einer per Tastatur aufgelösten Gruppe: Schlüssel der Nachfolger, von West nach Ost. */
  private pendingFocus: string[] | null = null;

  constructor(
    private readonly injector: EnvironmentInjector,
    private readonly map: WorldMapInstance,
    private readonly events: VolcanoLayerEvents,
  ) {
    this.appRef = injector.get(ApplicationRef);
    this.doc = injector.get(DOCUMENT);
  }

  /** Tauscht den Index aus (z. B. wenn alle Vulkane geladen sind) und aktualisiert die Ebene. */
  setIndex(index: VolcanoClusterIndex): void {
    this.closeSpread(false);
    this.index = index;
    this.update();
  }

  /**
   * Gleicht die Elemente mit der aktuellen Zoomstufe und dem Ausschnitt ab. `settled`: Die Kamera steht wieder still;
   * ein noch offener Fokuswunsch aus dem Auflösen einer Gruppe verfällt dann.
   */
  update(settled = false): void {
    if (!this.index) return;
    const { zoom } = this.map.getView();
    // Solange der Globus sichtbar ist, die ganze Erde: MapLibre blendet die Rückseite selbst aus.
    const bounds = zoom < GLOBE_TO_FLAT_END_ZOOM ? null : this.map.getBounds();
    const items = this.index.items(zoom, bounds);
    const wanted = new Set(items.map((i) => i.key));
    const focused = this.focusedEntry();
    const lost = focused && !wanted.has(focused.item.key) ? focused.item : null;

    if (this.spread && !wanted.has(this.spread.cluster.key)) this.closeSpread(false);
    for (const [key, entry] of this.entries) {
      if (!wanted.has(key)) this.removeEntry(key, entry);
    }
    for (const item of items) {
      if (!this.entries.has(item.key)) this.entries.set(item.key, this.createEntry(item));
    }
    this.sortHosts();

    // Während der Kamerafahrt durch Zwischenstufen gibt es die Nachfolger noch nicht: Der Wunsch bleibt bis zum Ziel.
    const target = this.pendingFocus?.map((key) => this.entries.get(key)).find((e) => e !== undefined);
    if (target) {
      this.pendingFocus = null;
      this.focusEntry(target);
      return;
    }
    if (settled) this.pendingFocus = null;
    if (lost) this.focusSuccessor(lost);
  }

  /** Die Schaltfläche des Markers eines Vulkans, falls er gerade einzeln (oder aufgefächert) zu sehen ist. */
  button(id: string): HTMLButtonElement | null {
    const entry = this.entries.get(`v:${id}`) ?? this.spread?.markers.find((m) => m.item.key === `v:${id}`);
    return entry?.host.querySelector('button') ?? null;
  }

  /** Fokussiert den Marker des Vulkans, sonst die Gruppe, die ihn enthält, sonst die Karte. */
  focusVolcano(volcano: Volcano): void {
    const button = this.button(volcano.id);
    if (button) {
      button.focus();
      return;
    }
    this.focusSuccessor({ kind: 'volcano', key: `v:${volcano.id}`, coordinates: volcano.coordinates, volcano });
  }

  get spreadOpen(): boolean {
    return this.spread !== null;
  }

  /** Schließt das Auffächern; lag der Fokus darin, geht er zurück auf die Gruppe. */
  closeSpread(restoreFocus = true): void {
    const spread = this.spread;
    if (!spread) return;
    const hadFocus = spread.markers.some((m) => m.host.contains(this.doc.activeElement));
    this.spread = null;
    for (const marker of spread.markers) this.destroyEntry(marker);
    spread.lines.remove();
    if (restoreFocus && hadFocus) {
      const group = this.entries.get(spread.cluster.key);
      if (group) this.focusEntry(group);
    }
  }

  destroy(): void {
    this.closeSpread(false);
    for (const [key, entry] of this.entries) this.removeEntry(key, entry);
    this.index = null;
  }

  private createEntry(item: MapItem): Entry {
    return item.kind === 'volcano' ? this.createMarker(item.volcano, item, item.coordinates) : this.createCluster(item);
  }

  private createMarker(volcano: Volcano, item: MapItem, at: LngLat, offset?: ScreenOffset): Entry {
    return this.mount(VolcanoMarker, item, at, offset, (ref, handle) => {
      ref.setInput('volcano', volcano);
      ref.instance.selected.subscribe((byKeyboard) => this.events.select(volcano, byKeyboard));
      ref.instance.focused.subscribe(() => {
        if (!handle().isVisible()) this.events.reveal(volcano.coordinates);
      });
    });
  }

  private createCluster(item: ClusterItem): Entry {
    return this.mount(VolcanoCluster, item, item.coordinates, undefined, (ref, handle) => {
      ref.setInput('count', item.count);
      ref.setInput('active', item.active);
      ref.setInput('famous', item.famous?.name ?? null);
      ref.setInput('spread', this.index!.expansionZoom(item.clusterId) > MAX_ZOOM);
      ref.instance.activated.subscribe(({ viaKeyboard }) => this.activateCluster(item, viaKeyboard));
      ref.instance.focused.subscribe(() => {
        if (!handle().isVisible()) this.events.reveal(item.coordinates);
      });
    });
  }

  /** Legt eine Komponente als Marker auf die Karte; scheitert das, wird sie wieder abgebaut. */
  private mount<T extends VolcanoMarker | VolcanoCluster>(
    component: Type<T>,
    item: MapItem,
    at: LngLat,
    offset: ScreenOffset | undefined,
    setup: (ref: ComponentRef<T>, handle: () => MapMarkerHandle) => void,
  ): Entry {
    const host = this.doc.createElement('div');
    host.dataset['key'] = item.key;
    const ref = createComponent(component, { environmentInjector: this.injector, hostElement: host });
    this.appRef.attachView(ref.hostView);
    let handle: MapMarkerHandle | undefined;
    try {
      setup(ref, () => handle!);
      ref.changeDetectorRef.detectChanges();
      handle = this.map.addMarker(at, host, offset ? { offset } : undefined);
      return { item, ref, host, handle };
    } catch (error) {
      this.appRef.detachView(ref.hostView);
      ref.destroy();
      throw error;
    }
  }

  private activateCluster(item: ClusterItem, viaKeyboard: boolean): void {
    const index = this.index;
    if (!index) return;
    const zoom = index.expansionZoom(item.clusterId);
    if (zoom > MAX_ZOOM) {
      this.openSpread(item);
      return;
    }
    this.closeSpread(false);
    this.pendingFocus = viaKeyboard ? index.children(item.clusterId).map((c) => c.key) : null;
    this.events.zoomTo(item.coordinates, zoom);
  }

  /** Fächert die Vulkane einer Gruppe, die auch auf der größten Zoomstufe zusammenliegen, kreisförmig auf. */
  private openSpread(cluster: ClusterItem): void {
    if (this.spread?.cluster.key === cluster.key) return;
    this.closeSpread(false);
    this.pendingFocus = null;
    const leaves = this.index!.leaves(cluster.clusterId);
    const offsets = leaves.map((_, i) => spreadOffset(i, leaves.length));
    const lines = this.map.addMarker(cluster.coordinates, this.spreadLines(offsets));
    const markers = leaves.map((volcano, i) =>
      this.createMarker(
        volcano,
        { kind: 'volcano', key: `v:${volcano.id}`, coordinates: volcano.coordinates, volcano },
        cluster.coordinates,
        offsets[i],
      ),
    );
    this.spread = { cluster, markers, lines };
    if (markers[0]) this.focusEntry(markers[0]);
  }

  /** Feine Linien von der gemeinsamen Position zu den aufgefächerten Markern (nur Dekoration). */
  private spreadLines(offsets: readonly ScreenOffset[]): HTMLElement {
    const size = Math.max(...offsets.map(([x, y]) => Math.max(Math.abs(x), Math.abs(y)))) * 2 + 4;
    const half = size / 2;
    const svgNs = 'http://www.w3.org/2000/svg';
    const host = this.doc.createElement('div');
    host.className = 'volcano-spread-lines';
    host.setAttribute('aria-hidden', 'true');
    const svg = this.doc.createElementNS(svgNs, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    const path = this.doc.createElementNS(svgNs, 'path');
    path.setAttribute('d', offsets.map(([x, y]) => `M${half} ${half}L${half + x} ${half + y}`).join(''));
    svg.appendChild(path);
    host.appendChild(svg);
    return host;
  }

  /** Gibt den Fokus weiter, wenn sein Element verschwunden ist: an die Gruppe, die es enthält, sonst an das nächste. */
  private focusSuccessor(lost: MapItem): void {
    const index = this.index;
    const candidates = [...this.entries.values()];
    let target: Entry | undefined;
    if (lost.kind === 'volcano' && index) {
      target = candidates.find(
        (e) => e.item.kind === 'cluster' && index.leaves(e.item.clusterId).some((v) => v.id === lost.volcano.id),
      );
    }
    target ??= candidates
      .map((e) => ({ e, d: Math.hypot(e.item.coordinates[0] - lost.coordinates[0], e.item.coordinates[1] - lost.coordinates[1]) }))
      .sort((a, b) => a.d - b.d)[0]?.e;
    if (target) this.focusEntry(target);
    else this.events.focusMap();
  }

  private focusEntry(entry: Entry): void {
    entry.host.querySelector('button')?.focus();
  }

  private focusedEntry(): Entry | undefined {
    const active = this.doc.activeElement;
    if (!active) return undefined;
    for (const entry of this.entries.values()) if (entry.host.contains(active)) return entry;
    return undefined;
  }

  /** Ordnet die Elemente im DOM von West nach Ost, ohne das fokussierte Element zu bewegen. */
  private sortHosts(): void {
    const sorted = [...this.entries.values()]
      .sort((a, b) => a.item.coordinates[0] - b.item.coordinates[0])
      .map((e) => e.host);
    const parent = sorted[0]?.parentElement;
    if (!parent || sorted.some((h) => h.parentElement !== parent)) return;
    const current = [...parent.children].filter((c) => sorted.includes(c as HTMLElement));
    if (current.every((c, i) => c === sorted[i])) return;
    const focusedHost = this.focusedEntry()?.host;
    const pivot = focusedHost ? sorted.indexOf(focusedHost) : -1;
    if (pivot === -1) {
      for (const host of sorted) parent.appendChild(host);
      return;
    }
    for (const host of sorted.slice(0, pivot)) parent.insertBefore(host, focusedHost!);
    for (const host of sorted.slice(pivot + 1)) parent.appendChild(host);
  }

  private removeEntry(key: string, entry: Entry): void {
    this.entries.delete(key);
    this.destroyEntry(entry);
  }

  private destroyEntry(entry: Entry): void {
    entry.handle.remove();
    this.appRef.detachView(entry.ref.hostView);
    entry.ref.destroy();
  }
}
