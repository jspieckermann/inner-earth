import { inject, linkedSignal, Service, signal } from '@angular/core';
import { SettingsService } from '../../core/settings/settings.service';
import { INITIAL_VIEW, MapMode } from './map-style';

export interface MapView {
  center: [number, number];
  zoom: number;
}

/**
 * Zustand der Weltkarte für die laufende Sitzung (nicht gespeichert): Kartenansicht, Kartenausschnitt
 * und ob der Willkommenstext geschlossen wurde. Startansicht: Globus, bei abgeschalteten Animationen flach.
 * Ändert sich die Animations-Einstellung, gilt wieder deren Startansicht.
 */
@Service()
export class MapStateService {
  private readonly settings = inject(SettingsService);

  readonly mode = linkedSignal<MapMode>(() => (this.settings.reduceMotion() ? 'flat' : 'globe'));
  readonly view = signal<MapView>(INITIAL_VIEW);
  readonly welcomeDismissed = signal(false);

  dismissWelcome(): void {
    this.welcomeDismissed.set(true);
  }
}
