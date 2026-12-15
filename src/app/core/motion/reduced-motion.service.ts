import { DestroyRef, DOCUMENT, effect, inject, Service, signal } from '@angular/core';

export const REDUCE_MOTION_CLASS = 'reduce-motion';
const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** Folgt der Systemeinstellung „Bewegung reduzieren“ und markiert das Dokument, solange sie aktiv ist. */
@Service()
export class ReducedMotionService {
  private readonly document = inject(DOCUMENT);

  private readonly systemReducesMotion = signal(false);
  readonly reduceMotion = this.systemReducesMotion.asReadonly();

  constructor() {
    this.watchSystemPreference();
    effect(() => {
      this.document.documentElement.classList.toggle(REDUCE_MOTION_CLASS, this.reduceMotion());
    });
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
