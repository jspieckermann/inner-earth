import { Component, computed, effect, ElementRef, inject, viewChild } from '@angular/core';
import { TranslationKey } from '../../core/i18n/de';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { VolcanoCatalog } from '../../core/volcanoes/volcano-catalog';
import { formatNumber } from '../../core/volcanoes/volcano-format';
import { MapStateService } from './map-state.service';

/**
 * Schalter „Alle Vulkane“ im Abschnitt „Ansicht“ der Kartenoptionen: aus = die 50 bekanntesten Vulkane ohne Gruppen,
 * an = alle Vulkane mit Gruppen. Daneben steht, wie viele Vulkane die Karte zeigt. Das Laden übernimmt die Weltkarte.
 */
@Component({
  selector: 'app-volcano-mode-switch',
  imports: [TranslatePipe],
  template: `
    <label class="flex min-h-11 cursor-pointer items-center gap-2.5 px-1.5 text-sm">
      <input
        #toggle
        type="checkbox"
        role="switch"
        data-show-all
        [attr.aria-busy]="loading()"
        (change)="state.showAll.set(toggle.checked)"
      />
      <span class="flex-1 font-semibold">{{ 'map.showAll' | t }}</span>&ngsp;
      <span class="text-xs text-ink-subtle">{{ countText() }}</span>
    </label>
    <!-- Sichtbar im Panel (das auf schmalen Bildschirmen den Hinweis der Karte verdeckt); angesagt wird der Hinweis der Karte. -->
    <p class="m-0 px-1.5 pb-1 text-xs text-ink-muted empty:hidden" aria-hidden="true" data-mode-hint>
      @if (hintKey(); as key) {
        {{ key | t }}
      }
    </p>
  `,
})
export class VolcanoModeSwitch {
  protected readonly state = inject(MapStateService);
  private readonly catalog = inject(VolcanoCatalog);
  private readonly i18n = inject(I18nService);
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('toggle');

  protected readonly loading = computed(() => this.state.showAll() && this.catalog.status() === 'loading');
  /** Laden läuft oder ist gescheitert (bis zum nächsten Einschalten). */
  protected readonly hintKey = computed<TranslationKey | null>(() => {
    if (this.loading()) return 'map.volcanoesLoading';
    return this.catalog.status() === 'error' ? 'map.volcanoesError' : null;
  });

  /** „50 bekannteste“ oder die Gesamtzahl, sobald alle Vulkane geladen sind und gezeigt werden. */
  protected readonly countText = computed(() =>
    this.state.showAll() && this.catalog.status() === 'ready'
      ? formatNumber(this.catalog.volcanoes().length, this.i18n.language())
      : this.i18n.t('map.showAllFamous'),
  );

  constructor() {
    // Direkt am Element statt per Bindung: Scheitert das Laden vor der nächsten Aktualisierung, sähe die Bindung keine
    // Änderung, und der Schalter bliebe sichtbar an.
    effect(() => {
      this.input().nativeElement.checked = this.state.showAll();
    });
  }
}
