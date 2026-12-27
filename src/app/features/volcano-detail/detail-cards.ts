import { Component, input } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { ExplainedText } from '../../shared/explained-text';
import { DetailCard } from './content/volcano-detail-content';

/** Kurze Einträge mit Titel und Text im Raster, ohne Rahmen; z. B. für „Vulkan & Mensch“, „Besuchen“, „Wusstest du?“. */
@Component({
  selector: 'app-detail-cards',
  imports: [LocalizePipe, ExplainedText],
  template: `
    <ul class="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-x-8 gap-y-4 p-0">
      @for (card of cards(); track $index) {
        <li class="flex flex-col gap-0.5">
          <h3 [class]="highlight() ? 'm-0 text-base font-semibold text-lava-300' : 'm-0 text-base font-semibold'">
            {{ card.title | loc }}
          </h3>
          <p class="m-0 text-[15px] text-ink-muted"><app-explained-text [text]="[card.text]" format="inline" /></p>
        </li>
      }
    </ul>
  `,
})
export class DetailCards {
  readonly cards = input.required<readonly DetailCard[]>();
  /** Fakten-Stil („Wusstest du?“): Titel in Lava-Orange. */
  readonly highlight = input(false);
}
