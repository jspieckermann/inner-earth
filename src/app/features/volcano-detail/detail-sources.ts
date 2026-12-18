import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { formatDate } from '../../core/volcanoes/volcano-format';
import { DetailSource } from './content/volcano-detail-content';

/**
 * Abschnitt „Quellen“ zum Aufklappen, zu Beginn zugeklappt. Die Zusammenfassung trägt die Abschnittsüberschrift, die
 * Zahl der Einträge und das Datum „zuletzt geprüft“; aufgeklappt folgen Herausgeber, Link und Lizenz. Externe Links
 * öffnen in einem neuen Tab.
 */
@Component({
  selector: 'app-detail-sources',
  imports: [LocalizePipe, TranslatePipe],
  host: { class: 'block' },
  template: `
    <details class="group">
      <summary class="flex min-h-11 cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 [&::-webkit-details-marker]:hidden">
        <h2 [id]="headingId()" class="m-0 font-display text-xl leading-snug font-bold">{{ 'detail.section.sources' | t }}</h2>
        <span class="text-sm text-ink-subtle">{{ summary() }}</span>
        <svg
          class="ml-auto transition-transform group-open:rotate-180"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <ul class="m-0 mt-2 flex flex-col gap-1.5 pl-5 text-sm text-ink-muted">
        @for (source of sources(); track $index) {
          <li>
            @if (source.url; as url) {
              <a [href]="url" target="_blank" rel="noopener noreferrer"
                >{{ source.title | loc }}<span aria-hidden="true"> ↗</span
                ><span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
              >
            } @else {
              <span class="text-ink">{{ source.title | loc }}</span>
            }
            – {{ source.publisher | loc }}
            @if (source.license; as license) {
              <span class="block text-[13px] text-ink-subtle"
                >{{ 'detail.license' | t }}:
                @if (source.licenseUrl; as licenseUrl) {
                  <a [href]="licenseUrl" target="_blank" rel="noopener noreferrer license"
                    >{{ license | loc }}<span aria-hidden="true"> ↗</span
                    ><span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
                  >
                } @else {
                  {{ license | loc }}
                }
              </span>
            }
          </li>
        }
      </ul>
    </details>
  `,
})
export class DetailSources {
  private readonly i18n = inject(I18nService);
  readonly sources = input.required<readonly DetailSource[]>();
  /** ISO-Datum `JJJJ-MM-TT`. */
  readonly checkedOn = input.required<string>();
  /** ID der Überschrift, auf die der Abschnitt mit `aria-labelledby` verweist. */
  readonly headingId = input.required<string>();

  protected readonly summary = computed(() => {
    const count = this.i18n.t('detail.sourcesCount').replace('{count}', String(this.sources().length));
    const checked = this.i18n
      .t('detail.lastChecked')
      .replace('{date}', formatDate(this.checkedOn(), this.i18n.language()));
    return `${count} · ${checked}`;
  });
}
