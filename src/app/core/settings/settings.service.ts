import { computed, DestroyRef, DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { StorageService } from '../storage.service';

export const REDUCE_MOTION_STORAGE_KEY = 'inside-earth.reduceMotion';
export const REDUCE_MOTION_CLASS = 'reduce-motion';
const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Persönliche Einstellungen. „Animationen abschalten“ folgt ohne eigene Wahl der
 * Systemeinstellung „Bewegung reduzieren“; eine eigene Wahl hat Vorrang und wird gespeichert.
 */
@Service()
export class SettingsService {
  private readonly storage = inject(StorageService);
  private readonly document = inject(DOCUMENT);

  private readonly systemReducesMotion = signal(false);
  private readonly userChoice = signal<boolean | null>(this.restore());

  readonly reduceMotion = computed(() => this.userChoice() ?? this.systemReducesMotion());

  constructor() {
    this.watchSystemPreference();
    effect(() => {
      this.document.documentElement.classList.toggle(REDUCE_MOTION_CLASS, this.reduceMotion());
    });
  }

  setReduceMotion(value: boolean): void {
    this.userChoice.set(value);
    this.storage.set(REDUCE_MOTION_STORAGE_KEY, String(value));
  }

  private restore(): boolean | null {
    const stored = this.storage.get(REDUCE_MOTION_STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
    return null;
  }

  private watchSystemPreference(): void {
    const query = this.document.defaultView?.matchMedia?.(REDUCE_MOTION_QUERY);
    if (!query) return;
    this.systemReducesMotion.set(query.matches);
    const listener = (event: MediaQueryListEvent) => this.systemReducesMotion.set(event.matches);
    query.addEventListener('change', listener);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', listener));
  }
}
