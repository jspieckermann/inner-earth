import { Service, signal } from '@angular/core';
import type { Localized } from './volcanoes/volcano';

/**
 * Name der aktuellen Seite in beiden Sprachen, wenn er nicht aus einem Übersetzungsschlüssel stammt (z. B. der Name
 * eines Vulkans auf seiner Detailseite). Die Titel-Strategie bevorzugt ihn vor dem Routentitel.
 */
@Service()
export class PageNameService {
  private readonly current = signal<Localized | undefined>(undefined);
  readonly name = this.current.asReadonly();

  set(name: Localized): void {
    this.current.set(name);
  }

  clear(): void {
    this.current.set(undefined);
  }
}
