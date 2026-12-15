import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslationKey } from '../core/i18n/de';
import { TranslatePipe } from '../core/i18n/translate.pipe';

type NavIcon = 'globe' | 'book' | 'compass' | 'gear';

interface NavItem {
  readonly path: string;
  readonly labelKey: TranslationKey;
  readonly icon: NavIcon;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { path: '/map', labelKey: 'nav.map', icon: 'globe' },
  { path: '/knowledge', labelKey: 'nav.knowledge', icon: 'book' },
  { path: '/discover', labelKey: 'nav.discover', icon: 'compass' },
  { path: '/settings', labelKey: 'nav.settings', icon: 'gear' },
];

/**
 * Hauptnavigation. `top`: Leiste im Kopfbereich (ab Tablet), `bottom`: Leiste am unteren Rand (Smartphone).
 * Aktiver Eintrag: Farbe plus Unterstrich/Oberstrich und Fettung, `aria-current="page"`.
 */
@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <nav [attr.aria-label]="'nav.label' | t">
      <ul [class]="listClass()">
        @for (item of items; track item.path) {
          <li>
            <a
              [routerLink]="item.path"
              routerLinkActive="is-active"
              ariaCurrentWhenActive="page"
              [class]="linkClass()"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                aria-hidden="true"
              >
                @switch (item.icon) {
                  @case ('globe') {
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c3.2 3.6 3.2 14.4 0 18M12 3c-3.2 3.6-3.2 14.4 0 18" />
                  }
                  @case ('book') {
                    <path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z" />
                  }
                  @case ('compass') {
                    <circle cx="12" cy="12" r="9" />
                    <path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5Z" />
                  }
                  @case ('gear') {
                    <circle cx="12" cy="12" r="3.2" />
                    <path
                      d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"
                    />
                  }
                }
              </svg>
              <span>{{ item.labelKey | t }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
  styles: `
    a {
      color: var(--color-ink-muted);
      text-decoration: none;
    }
    a:hover {
      color: var(--color-ink);
    }
    a.is-active {
      color: var(--color-lava-300);
      font-weight: 600;
      border-color: var(--color-lava-500);
    }
  `,
})
export class MainNav {
  readonly layout = input<'top' | 'bottom'>('top');
  protected readonly items = NAV_ITEMS;

  protected readonly listClass = computed(() =>
    this.layout() === 'top'
      ? 'm-0 flex list-none gap-1 p-0'
      : 'm-0 grid list-none grid-cols-4 p-0',
  );

  protected readonly linkClass = computed(() =>
    this.layout() === 'top'
      ? 'flex min-h-11 max-w-32 items-center gap-1.5 border-b-3 border-transparent px-2 text-sm leading-tight lg:max-w-none lg:gap-2 lg:px-4 lg:text-[15px]'
      : 'flex min-h-17 flex-col items-center justify-start gap-1 border-t-3 border-transparent px-1 pt-2 pb-1.5 text-center text-xs leading-tight',
  );
}
