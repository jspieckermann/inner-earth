import { expect, Page, test } from '@playwright/test';
import { NO_TOP_VOLCANO_WITHOUT_PAGE, TOP_WITHOUT_PAGE } from './support/volcanoes';
import {
  clusters,
  currentZoom,
  mainNav,
  marker,
  openMap,
  openOptions,
  optionsPanel,
  showAllSwitch,
  showAllVolcanoes,
  singleMarkers,
  volcanoesOnMap,
  worldMap,
  zoomInAt,
} from './support/map';

const VOLCANO_DATA = '**/data/volcanoes.json';

/** Vulkane der Startauswahl, die das GVP nicht zum Holozän zählt (Yellowstone, Kilimandscharo, Laacher See). */
const START_SELECTION_OUTSIDE_HOLOCENE = 3;

/** Hinweis der Karte zu den Vulkandaten: immer im DOM, leer, solange es nichts zu sagen gibt. */
const mapHint = (page: Page) => worldMap(page).locator(':scope > [role="status"]').last();
/** Sichtbare Kopie des Hinweises unter dem Schalter (für Screenreader verborgen). */
const switchHint = (page: Page) => optionsPanel(page).locator('[data-mode-hint]');

/** Zählt Anfragen an die Daten aller Vulkane. */
function countVolcanoRequests(page: Page): () => number {
  let requests = 0;
  page.on('request', (r) => r.url().includes('/data/volcanoes.json') && requests++);
  return () => requests;
}

async function totalVolcanoes(page: Page): Promise<number> {
  const data = (await (await page.request.get('/data/volcanoes.json')).json()) as { volcanoes: unknown[] };
  return data.volcanoes.length + START_SELECTION_OUTSIDE_HOLOCENE;
}

async function zoomOutTo(page: Page, zoom: number): Promise<void> {
  while (Math.floor(await currentZoom(page)) > Math.floor(zoom)) {
    const before = await currentZoom(page);
    await page.getByRole('button', { name: 'Herauszoomen', exact: true }).click();
    await expect.poll(() => currentZoom(page)).toBeLessThan(before);
  }
}

test.describe('Die 50 bekanntesten Vulkane', () => {
  test('Weiterer bekannter Vulkan', async ({ page }) => {
    test.skip(TOP_WITHOUT_PAGE.length === 0, NO_TOP_VOLCANO_WITHOUT_PAGE);
    // Ein Vulkan der Top 50 ohne fertige Detailseite (aus den Daten gewählt).
    const volcano = TOP_WITHOUT_PAGE[TOP_WITHOUT_PAGE.length - 1];
    const name = volcano.name.en;
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await openMap(page, { allVolcanoes: false });
    await marker(page, name).focus();
    await page.keyboard.press('Enter');
    const card = page.getByRole('region', { name });
    await expect(card.getByRole('heading', { name })).toBeVisible();
    await expect(card.getByText(volcano.country.en, { exact: true })).toBeVisible();
    await expect(card.getByRole('link', { name: /^Learn more/ })).toHaveCount(0);
  });
});

test.describe('Modus „Bekannteste Vulkane“', () => {
  test('Startansicht; Keine Gruppen beim Zoomen; Keine Daten aller Vulkane beim Start', async ({ page }) => {
    const requests = countVolcanoRequests(page);
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    await expect(singleMarkers(page)).toHaveCount(50);
    await expect(clusters(page)).toHaveCount(0);
    for (const name of ['Vesuv', 'Fuji', 'Kilimandscharo']) await expect(marker(page, name)).toHaveCount(1);

    // Hineinzoomen auf Italien und zurück: keine Gruppe, Vesuv, Ätna und Stromboli bleiben einzeln.
    const startZoom = await currentZoom(page);
    await zoomInAt(page, marker(page, 'Vesuv'), 5);
    await expect(clusters(page)).toHaveCount(0);
    for (const name of ['Vesuv', 'Ätna', 'Stromboli']) await expect(marker(page, name)).toHaveCount(1);
    await zoomOutTo(page, startZoom);
    await expect(clusters(page)).toHaveCount(0);
    await expect(singleMarkers(page)).toHaveCount(50);
    expect(requests()).toBe(0);
  });
});

test.describe('Laden aller Vulkane bei Bedarf', () => {
  test('Erstes Einschalten; Alle Vulkane mit Gruppen; Zurück zu den bekanntesten Vulkanen; Erneutes Umschalten', async ({
    page,
  }) => {
    const total = await totalVolcanoes(page);
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route(VOLCANO_DATA, async (route) => {
      await held;
      await route.continue().catch(() => undefined);
    });
    const requests = countVolcanoRequests(page);
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    const zoom = await currentZoom(page);
    const vesuvius = (await marker(page, 'Vesuv').boundingBox())!;

    // Schalter in den Kartenoptionen: im Abschnitt „Ansicht“, vor „Ebenen“ und „Legende“, mit „50 bekannteste“.
    await openOptions(page);
    const toggle = showAllSwitch(page);
    await expect(toggle).toHaveAccessibleName(/^Alle Vulkane.*50 bekannteste$/);
    const viewHeading = optionsPanel(page).getByRole('heading', { name: 'Ansicht' });
    const layersHeading = optionsPanel(page).getByRole('heading', { name: 'Ebenen' });
    const [v, s, l] = await Promise.all([viewHeading, toggle, layersHeading].map((x) => x.boundingBox()));
    expect(v!.y).toBeLessThan(s!.y);
    expect(s!.y).toBeLessThan(l!.y);
    await expect(mapHint(page)).toHaveText('');

    // Laden: Hinweis erscheint, die Karte zeigt weiter die 50 bekanntesten.
    await toggle.check();
    await expect(mapHint(page)).toHaveText('Vulkane werden geladen …');
    await expect(switchHint(page)).toHaveText('Vulkane werden geladen …');
    await expect(singleMarkers(page)).toHaveCount(50);
    release();
    await expect(mapHint(page)).toHaveText('', { timeout: 15_000 });
    await expect(clusters(page).first()).toBeAttached();
    await expect.poll(() => volcanoesOnMap(page)).toBe(total);
    await expect(toggle).toHaveAccessibleName(new RegExp(`^Alle Vulkane.*${total.toLocaleString('de-DE')}$`));
    expect(await currentZoom(page)).toBe(zoom);

    // Ausschalten: keine Gruppen, 50 einzelne Marker, Mittelpunkt und Zoom unverändert.
    await toggle.uncheck();
    await expect(clusters(page)).toHaveCount(0);
    await expect(singleMarkers(page)).toHaveCount(50);
    expect(await currentZoom(page)).toBe(zoom);
    const after = (await marker(page, 'Vesuv').boundingBox())!;
    expect(Math.abs(after.x - vesuvius.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(after.y - vesuvius.y)).toBeLessThanOrEqual(1);

    // Erneut einschalten: sofort alle Vulkane, ohne neue Anfrage.
    await toggle.check();
    await expect(clusters(page).first()).toBeAttached();
    await expect(mapHint(page)).toHaveText('');
    expect(requests()).toBe(1);
  });

  test('Daten nicht erreichbar', async ({ page }) => {
    await page.route(VOLCANO_DATA, (route) => route.fulfill({ status: 503, body: '' }));
    await openMap(page, { allVolcanoes: false });
    await openOptions(page);
    await showAllSwitch(page).check();
    await expect(mapHint(page)).toContainText('bekanntesten Vulkane');
    await expect(switchHint(page)).toContainText('bekanntesten Vulkane');
    await expect(showAllSwitch(page)).not.toBeChecked();
    await expect(singleMarkers(page)).toHaveCount(50);
    await expect(clusters(page)).toHaveCount(0);

    // Erneutes Einschalten startet einen neuen Ladeversuch.
    await page.unroute(VOLCANO_DATA);
    await showAllSwitch(page).check();
    await expect(clusters(page).first()).toBeAttached({ timeout: 15_000 });
    await expect(showAllSwitch(page)).toBeChecked();
    await expect(mapHint(page)).toHaveText('');
  });
});

test.describe('Schalter „Alle Vulkane“', () => {
  test('Modus bleibt in der Sitzung', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    await showAllVolcanoes(page);
    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await mainNav(page).getByRole('link', { name: 'Weltkarte' }).click();
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
    await expect(clusters(page).first()).toBeAttached();
    await openOptions(page);
    await expect(showAllSwitch(page)).toBeChecked();
  });
});
