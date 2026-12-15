import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../core/i18n/translate.pipe';
import { MainNav } from './main-nav';

/** Kopfbereich mit Titel (führt zur Weltkarte) und – ab Tablet-Breite – der Hauptnavigation. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe, MainNav],
  host: { class: 'block' },
  template: `
    <header
      class="flex h-14 items-center justify-between border-b border-basalt-700 bg-basalt-900 px-4 md:h-16 md:px-6"
    >
      <a
        routerLink="/map"
        class="flex min-h-11 items-center gap-2.5 text-ink no-underline"
        [attr.aria-label]="'app.homeLink' | t"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 20 L9 9 H15 L22 20 Z" fill="#6e6152" />
          <path d="M10.2 9 L12 12.5 L13.8 9 Z" fill="#ff7a2f" />
          <path
            d="M12 6V2.5M8.8 6.6 7.2 4M15.2 6.6 16.8 4"
            stroke="#ff7a2f"
            stroke-width="1.6"
            stroke-linecap="round"
            fill="none"
          />
        </svg>
        <span class="font-display text-lg font-bold tracking-tight md:text-xl">{{ 'app.title' | t }}</span>
      </a>
      <app-main-nav class="hidden md:block" layout="top" />
    </header>
  `,
})
export class AppHeader {}
