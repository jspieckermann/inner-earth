import { computed, inject, InjectionToken, Service, signal } from '@angular/core';
import { I18nService } from '../i18n/i18n.service';
import { buildTermIndex } from './find-terms';
import type { GlossaryEntry } from './glossary-entry';

/** Lädt die Glossardaten als eigenes Paket; in Tests austauschbar. */
export const GLOSSARY_LOADER = new InjectionToken<() => Promise<readonly GlossaryEntry[]>>('GLOSSARY_LOADER', {
  providedIn: 'root',
  factory: () => () => import('./glossary').then((m) => m.GLOSSARY),
});

/** Hält die Glossardaten für die Begriffe im Text. Sie laden erst beim ersten Bedarf, damit die Karte nicht schwerer startet. */
@Service()
export class GlossaryService {
  private readonly i18n = inject(I18nService);
  private readonly loader = inject(GLOSSARY_LOADER);
  private readonly entries = signal<readonly GlossaryEntry[] | undefined>(undefined);
  private loading = false;

  /** Suche nach Begriffen in der eingestellten Sprache; `undefined`, solange die Daten fehlen. */
  readonly index = computed(() => {
    const entries = this.entries();
    return entries && buildTermIndex(entries, this.i18n.language());
  });

  /** Lädt die Daten einmal. Scheitert das, bleiben die Texte ohne Begriffe stehen, und der nächste Aufruf versucht es erneut. */
  load(): void {
    if (this.loading || this.entries()) return;
    this.loading = true;
    this.loader()
      .then((entries) => this.entries.set(entries))
      .catch(() => undefined)
      .finally(() => (this.loading = false));
  }
}
