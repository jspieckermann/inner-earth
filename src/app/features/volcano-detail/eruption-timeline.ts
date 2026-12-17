import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { formatHistoricYear } from '../../core/volcanoes/volcano-format';
import { TimelineEntry } from './content/volcano-detail-content';

/** Zeitleiste der wichtigsten Ausbrüche, von alt nach jung; Zeitpunkte mit „um“/„v. Chr.“ bzw. „c.“/„BCE“. */
@Component({
  selector: 'app-eruption-timeline',
  template: `
    <ol class="m-0 flex max-w-3xl list-none flex-col p-0">
      @for (entry of entries(); track $index) {
        <li class="grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
          <span class="flex flex-col items-center self-stretch" aria-hidden="true">
            <span class="mt-[7px] size-2.5 flex-none rounded-full bg-lava-500"></span>
            <span class="w-px flex-1 bg-basalt-600"></span>
          </span>
          <span class="flex flex-col pb-3.5 text-[15px]">
            <span class="font-semibold text-lava-300" data-when>{{ entry.when }}</span>
            <span>{{ entry.text }}</span>
          </span>
        </li>
      }
    </ol>
  `,
})
export class EruptionTimeline {
  private readonly i18n = inject(I18nService);
  readonly timeline = input.required<readonly TimelineEntry[]>();

  protected readonly entries = computed(() => {
    const language = this.i18n.language();
    return this.timeline().map((entry) => {
      const from = formatHistoricYear(entry.from, entry.approximate ?? false, language);
      const when = entry.to === undefined ? from : `${from}–${formatHistoricYear(entry.to, false, language)}`;
      return { when, text: entry.text[language] };
    });
  });
}
