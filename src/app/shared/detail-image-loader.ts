import type { ImageLoaderConfig } from '@angular/common';

/** Bilddateien liegen als `<basePath>-800.webp` und `<basePath>-1600.webp` vor. */
export function detailImageLoader(config: ImageLoaderConfig): string {
  const width = config.width !== undefined && config.width <= 800 ? 800 : 1600;
  return `${config.src}-${width}.webp`;
}

/** Relief der Mini-Karten: `<basePath>-640.webp` und `<basePath>-1280.webp`. */
export function mapImageLoader(config: ImageLoaderConfig): string {
  const width = config.width !== undefined && config.width <= 640 ? 640 : 1280;
  return `${config.src}-${width}.webp`;
}
