import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { LocalizePipe } from '../../../core/i18n/localize.pipe';
import type { Localized } from '../../../core/volcanoes/volcano';

const ACCRETION: Localized = {
  de: 'Gesteinsbrocken stürzen auf die junge, glühende Erde',
  en: 'Chunks of rock crash onto the young, glowing Earth',
};
const ACCRETION_LABEL: Localized = {
  de: 'Restwärme aus der Entstehung der Erde',
  en: 'Heat left over from the Earth’s formation',
};
const DECAY: Localized = {
  de: 'Im Gestein zerfallen einzelne Atome und geben dabei Wärme ab',
  en: 'Single atoms in the rock decay and give off heat',
};
const DECAY_LABEL: Localized = {
  de: 'Radioaktiver Zerfall im Gestein',
  en: 'Radioactive decay in the rock',
};

const DECAY_NOTE: Localized = {
  de: 'Die Atome sind riesig vergrößert gezeichnet.',
  en: 'The atoms are drawn hugely enlarged.',
};

/** Die zwei Hauptquellen der Erdwärme als gerenderte Bilder nebeneinander; ohne Anteile, weil diese nicht sicher bekannt sind. */
@Component({
  selector: 'app-earth-heat-graphic',
  imports: [NgOptimizedImage, LocalizePipe],
  host: { class: 'grid grid-cols-2 gap-3.5' },
  template: `
    <figure class="m-0 flex flex-col gap-1.5">
      <img
        ngSrc="images/knowledge/inside-the-earth/heat-accretion.webp"
        width="800"
        height="533"
        [alt]="accretion | loc"
        class="block h-auto w-full rounded-xl"
      />
      <figcaption class="text-[15px] font-semibold">{{ accretionLabel | loc }}</figcaption>
    </figure>
    <figure class="m-0 flex flex-col gap-1.5">
      <img
        ngSrc="images/knowledge/inside-the-earth/heat-decay.webp"
        width="800"
        height="533"
        [alt]="decay | loc"
        class="block h-auto w-full rounded-xl"
      />
      <figcaption class="text-[15px] font-semibold">
        {{ decayLabel | loc }}
        <span class="block text-[13px] font-normal text-ink-subtle">{{ decayNote | loc }}</span>
      </figcaption>
    </figure>
  `,
})
export class EarthHeatGraphic {
  protected readonly accretion = ACCRETION;
  protected readonly accretionLabel = ACCRETION_LABEL;
  protected readonly decay = DECAY;
  protected readonly decayNote = DECAY_NOTE;
  protected readonly decayLabel = DECAY_LABEL;
}
