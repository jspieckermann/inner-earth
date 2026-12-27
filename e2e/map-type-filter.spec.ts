import { expect, Page, test } from '@playwright/test';
import {
  currentZoom,
  holdRelief,
  marker,
  openOptions,
  optionsButton,
  showAllSwitch,
  singleMarkers,
  volcanoesOnMap,
  worldMap,
} from './support/map';

const filterStatus = (page: Page) => page.getByRole('status').filter({ hasText: /^\s*Nur / });
const clearButton = (page: Page) => page.getByRole('button', { name: 'Filter aufheben, alle Vulkane zeigen' });

test.describe('Karte mit Typfilter öffnen', () => {
  test('Alle Schildvulkane (vom Kapitel zur Karte); Filter aufheben', async ({ page }) => {
    test.setTimeout(60_000);
    await holdRelief(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/knowledge/volcano-types');
    await page.getByRole('link', { name: 'Zeig mir alle Schildvulkane' }).click();

    await expect(page).toHaveURL(/\/map\?type=shield$/);
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
    // Alle Schildvulkane, nicht nur die unter den 50 bekanntesten: eine dreistellige Zahl.
    await expect(filterStatus(page)).toHaveText(/^\s*Nur Schildvulkane: \d{3}\s*$/, { timeout: 15_000 });
    const all = Number((await filterStatus(page).innerText()).split(':')[1]);
    await expect.poll(() => volcanoesOnMap(page)).toBe(all);

    // Ohne „Alle Vulkane“ bleiben die Schildvulkane unter den bekanntesten, alle als einzelne Marker.
    await openOptions(page);
    await expect(showAllSwitch(page)).toBeChecked();
    await showAllSwitch(page).uncheck();
    await page.keyboard.press('Escape');
    await expect(filterStatus(page)).not.toHaveText(`Nur Schildvulkane: ${all}`);
    const famous = Number((await filterStatus(page).innerText()).split(':')[1]);
    await expect(singleMarkers(page)).toHaveCount(famous);

    // Aufheben behält den Ausschnitt: Ein sichtbarer Marker bleibt an seiner Stelle.
    const name = (await singleMarkers(page).filter({ visible: true }).first().getAttribute('aria-label'))!.split(',')[0];
    const before = (await marker(page, name).boundingBox())!;
    const zoom = await currentZoom(page);
    await clearButton(page).click();

    await expect(page).toHaveURL(/\/map$/);
    await expect(clearButton(page)).toBeHidden();
    await expect(filterStatus(page)).toHaveCount(0);
    await expect(page.locator('app-world-map canvas.maplibregl-canvas')).toBeFocused();
    await expect(singleMarkers(page)).toHaveCount(50);
    const after = (await marker(page, name).boundingBox())!;
    expect(Math.abs(after.x - before.x)).toBeLessThan(2);
    expect(Math.abs(after.y - before.y)).toBeLessThan(2);
    expect(await currentZoom(page)).toBe(zoom);
  });

  test('Unbekannter Typ', async ({ page }) => {
    await holdRelief(page);
    await page.goto('/map?type=gibt-es-nicht');
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
    await expect(singleMarkers(page)).toHaveCount(50);
    await expect(clearButton(page)).toBeHidden();
    await expect(page.getByText('Auf der Erde gibt es weit über tausend Vulkane')).toBeVisible();
  });
});

test.describe('Filter sichtbar und aufhebbar', () => {
  test('Leiste mit dem längsten Namen verdeckt keine Bedienelemente', { tag: '@layout' }, async ({ page }) => {
    test.setTimeout(60_000);
    await holdRelief(page);
    await page.goto('/map?type=volcanic-field');
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
    await expect(filterStatus(page)).toBeVisible({ timeout: 15_000 });

    const button = (await clearButton(page).boundingBox())!;
    expect(button.width).toBeGreaterThanOrEqual(44);
    expect(button.height).toBeGreaterThanOrEqual(44);

    const bar = (await clearButton(page).locator('..').boundingBox())!;
    expect(bar.x).toBeGreaterThanOrEqual(0);
    expect(bar.x + bar.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    for (const control of [
      optionsButton(page),
      page.getByRole('button', { name: 'Hineinzoomen', exact: true }),
      page.getByRole('button', { name: 'Herauszoomen', exact: true }),
    ]) {
      const box = (await control.boundingBox())!;
      const apart =
        box.x + box.width <= bar.x || box.x >= bar.x + bar.width || box.y + box.height <= bar.y || box.y >= bar.y + bar.height;
      expect(apart).toBe(true);
    }
  });
});
