import { expect, Locator, Page } from '@playwright/test';

export const worldMap = (page: Page) => page.locator('app-world-map');

export const mainNav = (page: Page, name = 'Hauptnavigation') => page.getByRole('navigation', { name });

export const mapCanvas = (page: Page, name = 'Interaktive Weltkarte') => page.getByRole('region', { name });

/** Marker über seinen zugänglichen Namen („Vesuv, Italien, …“). */
export const marker = (page: Page, name: string) =>
  worldMap(page).getByRole('button', { name: new RegExp(`^${name},`) });

/** Öffnet die Weltkarte und wartet, bis sie fertig geladen ist. Mit `reduceMotion` richtet sich die Karte ohne Animation aus. */
export async function openMap(page: Page, { reduceMotion = false } = {}): Promise<void> {
  if (reduceMotion) await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/map');
  // WebGL läuft in Software; bei paralleler Last braucht der erste Aufbau mitunter deutlich länger als 5 s.
  await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
}

export async function currentZoom(page: Page): Promise<number> {
  return Number(await worldMap(page).getAttribute('data-zoom'));
}

/** Zoomt per Mausrad über dem Marker hinein, bis die Zoomstufe erreicht ist (der Marker bleibt unter dem Zeiger). */
export async function zoomInAt(page: Page, target: Locator, minZoom: number): Promise<void> {
  await expect(async () => {
    const box = (await target.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, -400);
    expect(await currentZoom(page)).toBeGreaterThan(minZoom);
  }).toPass({ timeout: 15_000 });
}

/** Sichtbarkeit des Markers wie MapLibre sie setzt: Produkt der Deckkraft des Buttons und seiner Vorfahren. */
export function effectiveOpacity(target: Locator): Promise<number> {
  return target.evaluate((el) => {
    let opacity = 1;
    for (let node: Element | null = el; node; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity);
    }
    return opacity;
  });
}

/** Sucht eine freie Stelle der Karte (kein Marker, keine Bedienelemente) im angegebenen Bereich des Viewports. */
export async function emptyMapPoint(page: Page, xShare: number, yShare: number): Promise<{ x: number; y: number }> {
  const viewport = page.viewportSize()!;
  const point = { x: Math.round(viewport.width * xShare), y: Math.round(viewport.height * yShare) };
  const isCanvas = await page.evaluate(
    ({ x, y }) => document.elementFromPoint(x, y)?.classList.contains('maplibregl-canvas') ?? false,
    point,
  );
  expect(isCanvas, `freie Kartenstelle bei ${point.x}/${point.y}`).toBe(true);
  return point;
}
