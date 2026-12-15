import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, TranslatePipe],
  host: { class: 'flex min-h-full flex-col items-center justify-center gap-4 px-6 py-12 text-center' },
  template: `
    <p class="m-0 font-display text-6xl font-bold text-lava-300" aria-hidden="true">404</p>
    <h1 class="m-0 font-display text-3xl font-bold tracking-tight">{{ 'page.notFound' | t }}</h1>
    <p class="m-0 max-w-sm text-base text-ink-muted">{{ 'notFound.text' | t }}</p>
    <a
      routerLink="/map"
      class="inline-flex min-h-11 items-center rounded-xl bg-lava-500 px-5 font-semibold text-basalt-950 no-underline hover:bg-lava-300"
      >{{ 'notFound.link' | t }}</a
    >
  `,
})
export class NotFoundPage {}
