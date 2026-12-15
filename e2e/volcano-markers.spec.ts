import { expect, Locator, test } from '@playwright/test';
import { effectiveOpacity, mainNav, mapCanvas, marker, openMap, worldMap, zoomInAt } from './support/map';

/** Form und Farben des Marker-Symbols, um zwei Marker ohne Bezug auf konkrete Farbwerte zu vergleichen. */
function symbolLook(target: Locator) {
  return target.evaluate((button) => {
    const shapes = [...button.querySelectorAll('svg circle')].map(
      (c) => `${c.getAttribute('r')}:${getComputedStyle(c).fill === 'none' ? 'ring' : 'filled'}`,
    );
    const fills = [...button.querySelectorAll('svg circle')].map((c) => getComputedStyle(c).fill);
    return { shape: shapes.join('|'), colors: fills.join('|') };
  });
}

test.describe('Startauswahl der Vulkane', () => {
  test('Abdeckung der Startauswahl', async ({ page }) => {
    await page.goto('/map');
    const markers = worldMap(page).getByRole('button', { name: /(Aktiv|Schlummernd|Schlafend)$/ });
    await expect(markers.first()).toBeAttached();
    const count = await markers.count();
    expect(count).toBeGreaterThanOrEqual(20);
    expect(count).toBeLessThanOrEqual(30);
    for (const type of ['Schichtvulkan', 'Schildvulkan', 'Caldera']) {
      await expect(worldMap(page).getByRole('button', { name: new RegExp(`, ${type}, `) }).first()).toBeAttached();
    }
    await expect(marker(page, 'Erebus')).toHaveAccessibleName(/^Erebus, Antarktis,/);
  });

  test('Steckbrief in beiden Sprachen', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'World map' }).click();
    await expect(marker(page, 'Vesuvius')).toHaveAccessibleName('Vesuvius, Italy, Stratovolcano, Dozing');
    await expect(marker(page, 'Mauna Loa')).toHaveAccessibleName('Mauna Loa, USA (Hawaii), Shield volcano, Active');
  });
});

test.describe('Vulkan-Marker', () => {
  test('Marker an der richtigen Stelle; Status nicht nur über Farbe', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    const vesuvius = marker(page, 'Vesuv');
    const etna = marker(page, 'Ätna');
    const stromboli = marker(page, 'Stromboli');
    await zoomInAt(page, vesuvius, 3);

    const [v, e, s] = await Promise.all([vesuvius, etna, stromboli].map((m) => m.boundingBox()));
    for (const m of [vesuvius, etna, stromboli]) {
      await expect(m).toBeInViewport();
      expect(await effectiveOpacity(m)).toBe(1);
    }
    // Vesuv (40,8° N) liegt nördlich von Stromboli (38,8° N), dieser nördlich vom Ätna (37,7° N); beide liegen östlich des Vesuv.
    expect(v!.y).toBeLessThan(s!.y);
    expect(s!.y).toBeLessThan(e!.y);
    expect(e!.x).toBeGreaterThan(v!.x);
    expect(s!.x).toBeGreaterThan(v!.x);

    // Ätna (aktiv) und Laacher See (schlafend) unterscheiden sich in Farbe und Form.
    const active = await symbolLook(etna);
    const sleeping = await symbolLook(marker(page, 'Laacher See'));
    expect(active.shape).not.toBe(sleeping.shape);
    expect(active.colors).not.toBe(sleeping.colors);
  });

  test('Rückseite des Globus', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    // Hawaii liegt beim Start (Mitte 12° O) auf der abgewandten Seite.
    const maunaLoa = marker(page, 'Mauna Loa');
    await expect.poll(() => effectiveOpacity(maunaLoa)).toBe(0);
    await expect(maunaLoa).toHaveCSS('pointer-events', 'none');
    await expect.poll(() => effectiveOpacity(marker(page, 'Vesuv'))).toBe(1);
  });
});

test.describe('Legende', () => {
  test('Legende öffnen', async ({ page }) => {
    await page.goto('/map');
    const legend = page.locator('details').filter({ hasText: 'Legende' });
    const summary = legend.getByText('Legende');
    await expect(summary).toBeVisible();
    const closed = (await legend.boundingBox())!;
    expect(closed.height).toBeLessThanOrEqual(64);
    expect(closed.width).toBeLessThanOrEqual(200);

    await summary.click();
    for (const text of ['Aktiv', 'Schlummernd', 'Schlafend', 'Schichtvulkan', 'Schildvulkan', 'Caldera']) {
      await expect(legend.getByText(text, { exact: true })).toBeVisible();
    }
    await expect(legend.locator('svg circle').first()).toBeVisible();

    await summary.click();
    await expect(legend.getByText('Schildvulkan', { exact: true })).toBeHidden();
  });
});

test.describe('Marker barrierefrei bedienbar', () => {
  test('Screenreader-Name; Fokus auf verdeckten Marker; Marker per Tastatur öffnen', async ({ page }) => {
    await openMap(page, { reduceMotion: true });

    const fuji = marker(page, 'Fuji');
    await expect(fuji).toHaveAccessibleName('Fuji, Japan, Schichtvulkan, Schlummernd');
    const box = (await fuji.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(24);
    expect(box.height).toBeGreaterThanOrEqual(24);

    // Mit Tab von der Karte zum ersten Marker (West → Ost: Mauna Loa), der beim Start hinter dem Globus liegt.
    const maunaLoa = marker(page, 'Mauna Loa');
    await expect.poll(() => effectiveOpacity(maunaLoa)).toBe(0);
    await mapCanvas(page).focus();
    await page.keyboard.press('Tab');
    await expect(maunaLoa).toBeFocused();
    await expect.poll(() => effectiveOpacity(maunaLoa)).toBe(1);
    await expect(maunaLoa).toBeInViewport();

    await page.keyboard.press('Enter');
    await expect(page.getByRole('region', { name: 'Mauna Loa' })).toBeVisible();
  });
});
