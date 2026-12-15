import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationKey } from '../core/i18n/de';
import { TranslatePipe } from '../core/i18n/translate.pipe';

/** Platzhalter für Bereiche, die noch entstehen. Überschrift und Rücklink kommen aus den Routendaten. */
@Component({
  selector: 'app-placeholder-page',
  imports: [RouterLink, TranslatePipe],
  host: { class: 'flex min-h-full flex-col items-center justify-center gap-4 px-6 py-12 text-center' },
  template: `
    <div
      class="flex size-22 items-center justify-center rounded-full border border-basalt-700 bg-basalt-800 text-lava-300"
      aria-hidden="true"
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M2 20 L9 9 H15 L22 20 Z" />
        <path d="M12 6V2.5M8.8 6.6 7.2 4M15.2 6.6 16.8 4" stroke-linecap="round" />
      </svg>
    </div>
    <h1 class="m-0 font-display text-3xl font-bold tracking-tight md:text-4xl">{{ headingKey() | t }}</h1>
    <p class="m-0 max-w-sm text-base text-ink-muted">{{ 'placeholder.text' | t }}</p>
    @if (showBackToMap()) {
      <a
        routerLink="/map"
        class="inline-flex min-h-11 items-center rounded-xl bg-lava-500 px-5 font-semibold text-basalt-950 no-underline hover:bg-lava-300"
        >{{ 'placeholder.backToMap' | t }}</a
      >
    }
  `,
})
export class PlaceholderPage {
  readonly headingKey = input.required<TranslationKey>();
  readonly showBackToMap = input(false);
}
