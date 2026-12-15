import { Service, signal } from '@angular/core';
import { INITIAL_VIEW } from './map-style';

export interface MapView {
  center: [number, number];
  zoom: number;
}

/**
 * Zustand der Weltkarte für die laufende Sitzung (nicht gespeichert): Kartenausschnitt, ob der Willkommenstext
 * geschlossen wurde und der ausgewählte Vulkan (offene Vorschau-Karte).
 */
@Service()
export class MapStateService {
  readonly view = signal<MapView>(INITIAL_VIEW);
  readonly welcomeDismissed = signal(false);
  readonly selectedVolcanoId = signal<string | null>(null);

  dismissWelcome(): void {
    this.welcomeDismissed.set(true);
  }

  selectVolcano(id: string | null): void {
    this.selectedVolcanoId.set(id);
  }
}
