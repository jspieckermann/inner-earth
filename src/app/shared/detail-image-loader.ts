import type { ImageLoaderConfig } from '@angular/common';

/** Bilddateien liegen als `<basePath>-800.webp` und `<basePath>-1600.webp` vor. */
export function detailImageLoader(config: ImageLoaderConfig): string {
  const width = config.width !== undefined && config.width <= 800 ? 800 : 1600;
  return `${config.src}-${width}.webp`;
}
