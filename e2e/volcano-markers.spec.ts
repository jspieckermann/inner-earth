import { expect, Locator, test } from '@playwright/test';
import { NO_TOP_VOLCANO_WITHOUT_PAGE, TOP_WITHOUT_PAGE } from './support/volcanoes';
import { marker, openMap, openOptions, optionsPanel, showAllSwitch, singleMarkers, worldMap, zoomInAt, zoomToVolcano } from './support/map';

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

/** Sichtbare Größe des Symbols und stärkster Rand, um die Hervorhebung der Vulkane mit Detailseite zu vergleichen. */
function symbolEmphasis(target: Locator) {
  return target.evaluate((button) => {
    const svg = button.querySelector('svg')!;
    const strokes = [...svg.querySelectorAll('*')].map((el) => parseFloat(getComputedStyle(el).strokeWidth) || 0);
    return { size: svg.getBoundingClientRect().width, stroke: Math.max(...strokes) };
  });
}

test.describe('Startauswahl der Vulkane', () => {
  test('Steckbrief in beiden Sprachen', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    await zoomToVolcano(page, 'Vesuvius', 'best known: Vesuvius');
    await expect(marker(page, 'Vesuvius')).toHaveAccessibleName('Vesuvius, Italy, Stratovolcano, Dozing');
    await expect(marker(page, 'Etna')).toHaveAccessibleName('Etna, Italy (Sicily), Stratovolcano, Active');
  });
});

test.describe('Vulkan-Marker', () => {
  test('Marker an der richtigen Stelle; Status nicht nur über Farbe', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    await zoomToVolcano(page, 'Vesuv');
    const vesuvius = marker(page, 'Vesuv');
    const etna = marker(page, 'Ätna');
    // Der Ätna (37,7° N, 15,0° O) liegt südöstlich des Vesuv (40,8° N, 14,4° O).
    const v = (await vesuvius.boundingBox())!;
    const e = (await etna.boundingBox())!;
    expect(e.y).toBeGreaterThan(v.y);
    expect(e.x).toBeGreaterThan(v.x);
    const active = await symbolLook(etna);

    await zoomInAt(page, vesuvius, 7);
    const flegrei = marker(page, 'Campi Flegrei');
    const ischia = marker(page, 'Ischia');
    for (const m of [vesuvius, flegrei, ischia]) await expect(m).toBeInViewport();
    // Von West nach Ost: Ischia, Campi Flegrei, Vesuv.
    const [i, f, v2] = await Promise.all([ischia, flegrei, vesuvius].map((m) => m.boundingBox()));
    expect(i!.x).toBeLessThan(f!.x);
    expect(f!.x).toBeLessThan(v2!.x);

    // Ätna (aktiv) und Ischia (schlafend) unterscheiden sich in Farbe und Form.
    const sleeping = await symbolLook(ischia);
    expect(active.shape).not.toBe(sleeping.shape);
    expect(active.colors).not.toBe(sleeping.colors);
  });

  test('Vulkan mit Detailseite hervorgehoben', async ({ page }) => {
    test.skip(TOP_WITHOUT_PAGE.length === 0, NO_TOP_VOLCANO_WITHOUT_PAGE);
    // Bekannteste Vulkane: Santorin, Vesuv und ein Vulkan ohne Seite (aus den Daten) liegen als einzelne Marker auf der Karte.
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    const vesuvius = await symbolEmphasis(marker(page, 'Vesuv'));
    const plain = await symbolEmphasis(marker(page, TOP_WITHOUT_PAGE[0].name.de));
    // Der Vesuv (Detailseite fertig) ist größer und kräftiger umrandet; der Vulkan ohne Seite bleibt gewöhnlich.
    expect(vesuvius.size).toBeGreaterThan(plain.size);
    expect(vesuvius.stroke).toBeGreaterThan(plain.stroke);
    // Santorin (ebenfalls fertig, gleicher Status) ist genauso hervorgehoben.
    expect(await symbolEmphasis(marker(page, 'Santorin'))).toEqual(vesuvius);
  });

  test('Rückseite des Globus', async ({ page }) => {
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    // Beim Start (Mitte 12° O) liegt der Pazifik auf der abgewandten Seite: Marker und Gruppen dort sind unsichtbar.
    const opacities = await worldMap(page)
      .locator('[data-key]')
      .evaluateAll((hosts) =>
        hosts.map((h) => ({ opacity: getComputedStyle(h).opacity, events: getComputedStyle(h).pointerEvents })),
      );
    const hidden = opacities.filter((o) => o.opacity === '0');
    expect(hidden.length).toBeGreaterThan(0);
    expect(hidden.every((o) => o.events === 'none')).toBe(true);
    expect(opacities.some((o) => o.opacity === '1')).toBe(true);
  });
});

test.describe('Namen auf der Zoomstufe „Nah“', () => {
  test('Namen am Golf von Neapel; Keine Namen in der Weltansicht', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    await expect(worldMap(page)).toHaveAttribute('data-zoom-level', 'world');
    const single = singleMarkers(page).first();
    const name = (await single.getAttribute('aria-label'))!.split(',')[0];
    await expect(worldMap(page).getByText(name, { exact: true })).toBeHidden();

    await zoomToVolcano(page, 'Vesuv');
    await zoomInAt(page, marker(page, 'Vesuv'), 7);
    await expect(worldMap(page)).toHaveAttribute('data-zoom-level', 'near');
    for (const label of ['Vesuv', 'Campi Flegrei', 'Ischia']) {
      await expect(worldMap(page).getByText(label, { exact: true })).toBeVisible();
    }
  });
});

test.describe('Legende', () => {
  test('Legende bei den bekanntesten Vulkanen; Legende öffnen', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    const legend = page.locator('app-map-legend');
    await expect(legend).toBeHidden();
    await openOptions(page);
    await expect(optionsPanel(page).getByRole('heading', { name: 'Legende' })).toBeVisible();

    // Bekannteste Vulkane: Aktivitätsstufen und „Mit Detailseite“ sofort, keine Gruppe, Typsymbole zugeklappt.
    for (const text of ['Aktiv', 'Schlummernd', 'Schlafend', 'Mit Detailseite']) {
      await expect(legend.getByText(text, { exact: true })).toBeVisible();
    }
    await expect(legend.getByText('Gruppe', { exact: true })).toHaveCount(0);
    await expect(legend.getByText('Schildvulkan', { exact: true })).toBeHidden();

    // Alle Vulkane: zusätzlich die Beispielgruppe; „Alle Symbole“ klappt die Typsymbole auf.
    await showAllSwitch(page).check();
    await expect(legend.getByText('Gruppe', { exact: true })).toBeVisible();
    const summary = legend.getByText('Alle Symbole', { exact: true });
    await summary.click();
    const entries = [
      'Aktiv',
      'Schlummernd',
      'Schlafend',
      'Schichtvulkan',
      'Schildvulkan',
      'Caldera',
      'Lavadom',
      'Vulkanfeld, Kegel oder Spalte',
      'Unterseevulkan',
      'Vulkankomplex',
      'Mit Detailseite',
      'Gruppe',
    ];
    for (const text of entries) await expect(legend.getByText(text, { exact: true })).toBeVisible();
    await expect(
      legend.getByText('kein Ausbruch in den letzten 500 Jahren bekannt, kann aber wieder erwachen'),
    ).toBeVisible();
    await expect(legend.getByText(/Roter Ring: mindestens einer ist aktiv/)).toBeVisible();
    await expect(legend.locator('svg circle').first()).toBeVisible();

    await summary.click();
    await expect(legend.getByText('Schildvulkan', { exact: true })).toBeHidden();
  });
});

test.describe('Marker barrierefrei bedienbar', () => {
  test('Screenreader-Name; Marker per Tastatur öffnen', async ({ page }) => {
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    await zoomToVolcano(page, 'Vesuv');

    const vesuvius = marker(page, 'Vesuv');
    await expect(vesuvius).toHaveAccessibleName('Vesuv, Italien, Schichtvulkan, Schlummernd');
    const box = (await vesuvius.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(24);
    expect(box.height).toBeGreaterThanOrEqual(24);

    await vesuvius.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('region', { name: 'Vesuv' })).toBeVisible();
  });
});
