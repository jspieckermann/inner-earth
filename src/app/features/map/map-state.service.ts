import { Service, signal } from '@angular/core';
import type { LayerId } from './map-layer-catalog';
import { INITIAL_VIEW } from './map-style';

export interface MapView {
  center: [number, number];
  zoom: number;
}

/**
 * Zustand der Weltkarte für die laufende Sitzung (nicht gespeichert): Kartenausschnitt, ob der Willkommenstext
 * geschlossen wurde, der ausgewählte Vulkan (offene Vorschau-Karte) und die eingeschalteten Kartenebenen.
 */
@Service()
export class MapStateService {
  readonly view = signal<MapView>(INITIAL_VIEW);
  readonly welcomeDismissed = signal(false);
  readonly selectedVolcanoId = signal<string | null>(null);
  /** Eingeschaltete Kartenebenen; beim ersten Öffnen der Karte keine. */
  readonly layers = signal<ReadonlySet<LayerId>>(new Set());

  dismissWelcome(): void {
    this.welcomeDismissed.set(true);
  }

  selectVolcano(id: string | null): void {
    this.selectedVolcanoId.set(id);
  }

  setLayer(id: LayerId, on: boolean): void {
    this.layers.update((layers) => {
      if (layers.has(id) === on) return layers;
      const next = new Set(layers);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  /** Schaltet alle Ebenen aus (z. B. wenn ihre Daten nicht geladen werden konnten). */
  clearLayers(): void {
    if (this.layers().size > 0) this.layers.set(new Set());
  }
}
