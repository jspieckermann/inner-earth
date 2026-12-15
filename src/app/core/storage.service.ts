import { DOCUMENT, inject, Service } from '@angular/core';

/** Fehlertoleranter Zugriff auf den Gerätespeicher (localStorage). Ist er blockiert, wird still nichts gespeichert. */
@Service()
export class StorageService {
  private readonly window = inject(DOCUMENT).defaultView;

  get(key: string): string | null {
    try {
      return this.window?.localStorage.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  set(key: string, value: string): void {
    try {
      this.window?.localStorage.setItem(key, value);
    } catch {
      // Speicher nicht verfügbar: Wahl gilt nur für die laufende Sitzung.
    }
  }
}
