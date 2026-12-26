import { Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, pairwise } from 'rxjs';
import { TranslatePipe } from './core/i18n/translate.pipe';
import { ReducedMotionService } from './core/motion/reduced-motion.service';
import { AppHeader } from './layout/app-header';
import { MainNav } from './layout/main-nav';

/** Adresse ohne Parameter und Fragment. */
function pathOf(event: NavigationEnd): string {
  return event.urlAfterRedirects.split(/[?#]/)[0];
}

/** App-Shell: Sprunglink, Kopfbereich, Hauptinhalt und – auf dem Smartphone – Navigation am unteren Rand. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatePipe, AppHeader, MainNav],
  host: { class: 'flex h-dvh flex-col' },
  template: `
    <a
      href="#main"
      class="sr-only-focusable absolute top-2 left-4 z-50 rounded-lg bg-lava-500 px-4 py-2.5 font-semibold text-basalt-950 no-underline"
      (click)="skipToContent($event)"
      >{{ 'app.skipLink' | t }}</a
    >
    <app-header class="shrink-0" />
    <main #main id="main" tabindex="-1" class="relative min-h-0 flex-1 overflow-auto focus:outline-none">
      <router-outlet />
    </main>
    <app-main-nav class="shrink-0 border-t border-basalt-700 bg-basalt-900 md:hidden" layout="bottom" />
  `,
})
export class App {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Früh laden, damit die Systemeinstellung „Bewegung reduzieren“ sofort wirkt.
    inject(ReducedMotionService);

    const router = inject(Router);
    const subscription = router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        pairwise(), // Erstladen: Fokus bleibt am Dokumentanfang (Sprunglink zuerst).
      )
      .subscribe(([previous, current]) => {
        this.focusMain();
        const isBackOrForward = router.currentNavigation()?.trigger === 'popstate';
        if (!isBackOrForward && pathOf(previous) !== pathOf(current)) this.scrollToTop();
      });
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.focusMain();
  }

  /** Der Hauptinhalt scrollt in sich, nicht das Fenster; der Router setzt seine Position daher nicht zurück. */
  private scrollToTop(): void {
    this.main().nativeElement.scrollTop = 0;
  }

  private focusMain(): void {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
