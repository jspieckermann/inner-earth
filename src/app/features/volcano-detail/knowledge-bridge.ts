import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { KnowledgeBridgeContent } from './content/volcano-detail-content';

/** Wissens-Brücke „Mehr verstehen“: allgemeiner Begriff am Beispiel; Link zum Grundlagenartikel erst, wenn es ihn gibt. */
@Component({
  selector: 'app-knowledge-bridge',
  imports: [RouterLink, LocalizePipe, TranslatePipe],
  host: { class: 'block' },
  template: `
    <div class="flex items-start gap-3 rounded-[0.625rem] bg-ocean-900 px-3.5 py-3">
      <svg class="mt-0.5 flex-none text-lava-300" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
      </svg>
      <div class="flex flex-col gap-0.5">
      <p class="m-0 text-[15px] font-semibold text-lava-300">{{ 'detail.bridge' | t }}: {{ bridge().title | loc }}</p>
      <p class="m-0 text-[15px]">{{ bridge().text | loc }}</p>
      <p class="m-0 text-[13px] text-ink-subtle">
        @if (bridge().articlePath; as path) {
          <a [routerLink]="path" [fragment]="bridge().articleSection">{{ topic() }}</a>
        } @else {
          {{ topic() }} ({{ 'detail.bridgeSoon' | t }})
        }
      </p>
      </div>
    </div>
  `,
})
export class KnowledgeBridge {
  private readonly i18n = inject(I18nService);
  readonly bridge = input.required<KnowledgeBridgeContent>();

  protected readonly topic = computed(() =>
    this.i18n.t('detail.bridgeTopic').replace('{topic}', this.bridge().topic[this.i18n.language()]),
  );
}
