import { Component, computed, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { hasDetailPage } from '../../core/volcanoes/detail-pages';
import { localize, Volcano } from '../../core/volcanoes/volcano';
import {
  formatElevation,
  formatLastEruption,
  STATUS_HINT_KEYS,
  STATUS_KEYS,
  TYPE_KEYS,
} from '../../core/volcanoes/volcano-format';
import { ExplainedText } from '../../shared/explained-text';
import { VolcanoSymbol } from '../../shared/volcano-symbol';

/** Vorschau-Karte mit dem Kurz-Steckbrief eines Vulkans und, falls vorhanden, dem Weg zur Detailseite. */
@Component({
  selector: 'app-volcano-preview',
  imports: [RouterLink, TranslatePipe, ExplainedText, VolcanoSymbol],
  template: `
    <section aria-labelledby="volcano-preview-title" class="panel relative py-4 pr-14 pl-4 md:p-5 md:pr-14">
      <h2
        #heading
        id="volcano-preview-title"
        tabindex="-1"
        class="m-0 font-display text-xl font-semibold text-lava-300 focus:outline-none md:text-2xl"
      >
        {{ name() }}
      </h2>
      <dl class="mt-3 mb-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm md:text-[15px]">
        <dt class="text-ink-subtle">{{ 'preview.country' | t }}</dt>
        <dd class="m-0">{{ country() }}</dd>
        <dt class="text-ink-subtle">{{ 'preview.type' | t }}</dt>
        <dd class="m-0"><app-explained-text [text]="[typeKey() | t]" format="inline" /></dd>
        <dt class="text-ink-subtle">{{ 'preview.elevation' | t }}</dt>
        <dd class="m-0">{{ elevation() }}</dd>
        <dt class="text-ink-subtle">{{ 'preview.status' | t }}</dt>
        <dd class="m-0 flex items-start gap-2">
          <app-volcano-symbol class="mt-0.5" [status]="volcano().status" [type]="volcano().type" [size]="20" />
          <span>
            {{ statusKey() | t }}
            <span class="block text-xs leading-snug text-ink-subtle">{{ statusHintKey() | t }}</span>
          </span>
        </dd>
        <dt class="text-ink-subtle">{{ 'preview.lastEruption' | t }}</dt>
        <dd class="m-0">{{ lastEruption() }}</dd>
      </dl>
      @if (detail()) {
        <a
          [routerLink]="['/volcano', volcano().id]"
          (click)="opened.emit()"
          class="mt-4 inline-flex min-h-11 items-center rounded-lg bg-lava-500 px-4 font-semibold text-basalt-950 no-underline"
        >
          {{ 'preview.more' | t }}<span class="sr-only">&nbsp;{{ 'preview.moreAbout' | t }} {{ name() }}</span>
          <span aria-hidden="true">&nbsp;→</span>
        </a>
      }
      <button
        type="button"
        class="absolute top-1.5 right-1.5 flex size-11 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-ink-muted hover:text-ink"
        [attr.aria-label]="'preview.close' | t"
        (click)="closed.emit()"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </section>
  `,
  styles: `
    .panel {
      background: rgb(28 26 23 / 0.96);
      border: 1px solid var(--color-basalt-700);
      border-radius: 0.75rem;
      color: var(--color-ink);
    }
  `,
})
export class VolcanoPreview {
  private readonly i18n = inject(I18nService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  readonly volcano = input.required<Volcano>();
  readonly closed = output<void>();
  /** „Mehr erfahren“ gewählt: Die Detailseite öffnet sich. */
  readonly opened = output<void>();

  protected readonly name = computed(() => localize(this.volcano().name, this.i18n.language()));
  protected readonly detail = computed(() => hasDetailPage(this.volcano().id));
  protected readonly country = computed(() => localize(this.volcano().country, this.i18n.language()));
  protected readonly typeKey = computed(() => TYPE_KEYS[this.volcano().type]);
  protected readonly statusKey = computed(() => STATUS_KEYS[this.volcano().status]);
  protected readonly statusHintKey = computed(() => STATUS_HINT_KEYS[this.volcano().status]);
  protected readonly elevation = computed(() =>
    formatElevation(this.volcano().elevation, this.i18n.language(), (key) => this.i18n.t(key)),
  );
  protected readonly lastEruption = computed(() =>
    formatLastEruption(this.volcano().lastEruption, this.i18n.language(), (key) => this.i18n.t(key)),
  );

  focusHeading(): void {
    this.heading().nativeElement.focus();
  }

  /** Liegt der Fokus gerade in der Vorschau-Karte? */
  hasFocus(): boolean {
    const host = this.host.nativeElement;
    return host.contains(host.ownerDocument.activeElement);
  }
}
