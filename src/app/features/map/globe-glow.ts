import { Component, computed, input } from '@angular/core';

/** Radius des Scheins im Verhältnis zur Kugel. */
const GLOW_REACH = 1.055;
/** Feste Größe des gezeichneten Scheins in Pixeln, unabhängig von der Schriftgröße des Browsers. */
const SIZE = 1024;

/**
 * Schein der Atmosphäre: ein weicher Ring hinter der Kugel, der nur neben ihr zu sehen ist. Er hellt darum nichts auf der
 * Karte auf, und die Kontraste der Linien und Namen gelten bis zum Rand. Zur flachen Karte hin blendet er aus (`strength`).
 */
@Component({
  selector: 'app-globe-glow',
  host: {
    class: 'pointer-events-none absolute top-1/2 left-1/2 block -translate-1/2',
    'aria-hidden': 'true',
    '[style.width.px]': 'size',
    '[style.height.px]': 'size',
    '[style.scale]': 'scale()',
    '[style.opacity]': 'strength()',
  },
  template: '',
  styles: `
    :host {
      /* Eigene Ebene: Beim Zoomen skaliert der Browser sie nur, statt die ganze Fläche in jedem Bild neu zu zeichnen */
      will-change: scale;
      /* Der Kugelrand liegt bei 100 % / 1,055 ≈ 94,8 % */
      background: radial-gradient(
        closest-side,
        rgb(150 205 255 / 0.95) 94.8%,
        rgb(110 175 255 / 0.5) 95.4%,
        rgb(90 155 250 / 0.2) 96.4%,
        rgb(80 140 240 / 0.06) 98%,
        transparent
      );
    }
  `,
})
export class GlobeGlow {
  /** Radius der Kugel auf dem Bildschirm in Pixeln. */
  readonly radius = input.required<number>();
  /** 1 = voller Schein, 0 = keiner. */
  readonly strength = input.required<number>();

  protected readonly size = SIZE;
  protected readonly scale = computed(() => (2 * GLOW_REACH * this.radius()) / SIZE);
}
