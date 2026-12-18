import { Component, computed, input, linkedSignal } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { CrossSection, CrossSectionMaterial, SvgLabel } from './content/volcano-detail-content';
import { labelFill, labelSize, labelWeight } from './svg-label-class';

let nextId = 0;

/**
 * Zeichenreihenfolge der Materialien von hinten nach vorn: Gestein liegt über Wasser, Eis (Gletscher) über Gestein und
 * Lava, der Schlot ganz vorn.
 */
const MATERIAL_ORDER: readonly CrossSectionMaterial[] = ['magma', 'water', 'strata', 'lava', 'ice', 'conduit'];

/**
 * Beschrifteter Querschnitt als geologische Illustration. Ein Teil wird über die Schalter unter dem Bild (Tastatur,
 * Screenreader) oder per Klick ins Bild gewählt; die Hervorhebung ist ein gestrichelter heller Umriss plus invertierte
 * Nummer, nicht nur Farbe. Ohne Wahl ist der erste Teil aktiv.
 */
@Component({
  selector: 'app-cross-section',
  imports: [LocalizePipe, TranslatePipe],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <svg [attr.viewBox]="data().viewBox" role="img" [attr.aria-label]="data().title | loc" class="block h-auto w-full rounded-xl">
      <defs>
        <linearGradient [attr.id]="uid + '-sky'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1b2a3a" />
          <stop offset="1" stop-color="#25303a" />
        </linearGradient>
        <linearGradient [attr.id]="uid + '-water'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a7bc4" />
          <stop offset="0.55" stop-color="#14508a" />
          <stop offset="1" stop-color="#0c2f55" />
        </linearGradient>
        <linearGradient [attr.id]="uid + '-rock'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3f36" />
          <stop offset="1" stop-color="#221d19" />
        </linearGradient>
        <pattern [attr.id]="uid + '-hatch'" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 7H14" stroke="#000000" stroke-opacity="0.18" />
        </pattern>
        <pattern [attr.id]="uid + '-strata'" width="60" height="26" patternUnits="userSpaceOnUse">
          <rect width="60" height="26" fill="#86664f" />
          <rect y="4" width="60" height="3" fill="#c4b49c" />
          <rect y="7" width="60" height="7" fill="#5f4b3e" />
          <rect y="14" width="60" height="2" fill="#a8957e" />
          <rect y="16" width="60" height="6" fill="#74402e" />
          <rect y="22" width="60" height="4" fill="#4f4036" />
        </pattern>
        <!-- Eis: helle, bläulich-weiße Füllung mit kurzen waagrechten Strichen, damit es nicht nur über die Farbe von Wasser unterscheidbar ist. -->
        <pattern [attr.id]="uid + '-ice'" width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill="#dcebf5" />
          <path d="M2 4H11M14 9H22" stroke="#7d9db5" stroke-width="1.5" stroke-linecap="round" />
        </pattern>
        <linearGradient [attr.id]="uid + '-shade'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#000000" stop-opacity="0" />
          <stop offset="1" stop-color="#000000" stop-opacity="0.45" />
        </linearGradient>
        <linearGradient [attr.id]="uid + '-lava'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5a4639" />
          <stop offset="1" stop-color="#3a2e26" />
        </linearGradient>
        <radialGradient [attr.id]="uid + '-magma'" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stop-color="#ffd27a" />
          <stop offset="0.35" stop-color="#ff8a2f" />
          <stop offset="0.75" stop-color="#d9381e" />
          <stop offset="1" stop-color="#7a1a0c" />
        </radialGradient>
        <linearGradient [attr.id]="uid + '-conduit'" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#ff8a2f" />
          <stop offset="1" stop-color="#b84a1e" stop-opacity="0.7" />
        </linearGradient>
        <filter [attr.id]="uid + '-glow'" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <rect width="100%" height="100%" [attr.fill]="paint('sky')" />
      <path [attr.d]="data().ground" [attr.fill]="paint('rock')" />
      <path [attr.d]="data().ground" [attr.fill]="paint('hatch')" />
      @for (part of drawOrder(); track part.id) {
        @if (part.shape.material === 'magma') {
          <path [attr.d]="part.shape.d" fill="#ff6a1f" opacity="0.45" [attr.filter]="paint('glow')" />
        }
        <path [attr.d]="part.shape.d" [attr.fill]="paint(part.shape.material)" [attr.data-part]="part.id" class="cursor-pointer" (click)="select(part.id)" />
        @if (part.shape.material === 'strata') {
          <path [attr.d]="part.shape.d" [attr.fill]="paint('shade')" class="pointer-events-none" />
        }
        @if (part.shape.material === 'ice') {
          <path [attr.d]="part.shape.d" fill="none" stroke="#f4f9fc" stroke-width="1.5" stroke-linejoin="round" class="pointer-events-none" data-ice-outline />
        }
      }
      @if (data().seaLevelY; as y) {
        <line x1="0" [attr.y1]="y" x2="100%" [attr.y2]="y" stroke="#c9c0b4" stroke-opacity="0.6" stroke-dasharray="2 5" />
      }
      @if (selected(); as part) {
        <path [attr.d]="part.shape.d" fill="none" stroke="#f2ede6" stroke-width="2.5" stroke-dasharray="8 5" class="pointer-events-none" data-highlight />
      }
      @for (label of data().labels; track $index) {
        <text
          [attr.x]="label.x"
          [attr.y]="label.y"
          [attr.text-anchor]="label.anchor ?? 'start'"
          [attr.fill]="fill(label)"
          [attr.font-weight]="weight(label)"
          [attr.font-size]="size(label)"
          font-family="Inter, system-ui, sans-serif"
        >
          {{ label.text | loc }}
        </text>
      }
      @for (part of data().parts; track part.id; let i = $index) {
        <g aria-hidden="true" font-family="Inter, system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle">
          <circle
            [attr.cx]="part.marker[0]"
            [attr.cy]="part.marker[1]"
            r="17"
            [attr.fill]="part.id === selectedId() ? '#f2ede6' : '#12110f'"
            stroke="#f2ede6"
            stroke-width="1.5"
          />
          <text [attr.x]="part.marker[0]" [attr.y]="part.marker[1] + 6" [attr.fill]="part.id === selectedId() ? '#12110f' : '#f2ede6'">
            {{ i + 1 }}
          </text>
        </g>
      }
    </svg>
    <div role="group" [attr.aria-label]="'detail.crossSectionParts' | t" class="flex flex-wrap gap-1.5">
      @for (part of data().parts; track part.id; let i = $index) {
        <button type="button" class="part" [attr.aria-pressed]="part.id === selectedId()" [attr.data-part]="part.id" (click)="select(part.id)">
          <span class="num" aria-hidden="true">{{ i + 1 }}</span>
          {{ part.label | loc }}
        </button>
      }
    </div>
    <p aria-live="polite" class="m-0 text-[15px] text-ink-muted">
      @if (selected(); as part) {
        <strong class="text-ink">{{ part.label | loc }}:&nbsp;</strong><span data-part-text>{{ part.text | loc }}</span>
      }
    </p>
  `,
  styles: `
    .part {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 2.75rem;
      padding: 0 0.75rem 0 0.5rem;
      border-radius: 999px;
      border: 1.5px solid var(--color-basalt-600);
      background: transparent;
      color: var(--color-ink);
      font: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
    }
    .part[aria-pressed='true'] {
      border-color: var(--color-ink);
      background: var(--color-ink);
      color: var(--color-basalt-950);
    }
    .num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.375rem;
      height: 1.375rem;
      border-radius: 999px;
      background: var(--color-basalt-800);
      color: var(--color-ink);
      font-size: 0.75rem;
    }
    .part[aria-pressed='true'] .num {
      background: var(--color-basalt-950);
    }
  `,
})
export class CrossSectionView {
  readonly data = input.required<CrossSection>();

  /** Eindeutiger Präfix für die IDs der Verläufe und Muster. */
  protected readonly uid = `cross-section-${nextId++}`;

  protected readonly selectedId = linkedSignal(() => this.data().parts[0]?.id);
  protected readonly drawOrder = computed(() =>
    [...this.data().parts].sort((a, b) => MATERIAL_ORDER.indexOf(a.shape.material) - MATERIAL_ORDER.indexOf(b.shape.material)),
  );
  protected readonly selected = computed(() => this.data().parts.find((p) => p.id === this.selectedId()));
  protected readonly fill = labelFill;
  protected readonly weight = labelWeight;
  /** Der Querschnitt ist breiter als die Karte und wird stärker verkleinert, daher größere Schrift. */
  protected readonly size = (label: SvgLabel) => Math.round(labelSize(label) * 1.3);

  select(id: string): void {
    this.selectedId.set(id);
  }

  /** Verweis auf einen Verlauf, ein Muster oder einen Filter dieser Instanz. */
  protected paint(name: string): string {
    return `url(#${this.uid}-${name})`;
  }
}
