import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';
import { dragMap, findCluster, mainNav, mapItem, openMap, currentZoom, worldMap } from './support/map';

const LAYER_DATA = '**/data/plates.json';

/** Die Ebenen-Auswahl (zugeklappt beim Start) und ihre Bestandteile. */
const panel = (page: Page) => page.locator('app-map-layer-panel');
const panelToggle = (page: Page, name = 'Ebenen') => panel(page).getByText(name, { exact: true });
const layerSwitch = (page: Page, name: string) => panel(page).getByRole('switch', { name });
const layerStatus = (page: Page) => panel(page).getByRole('status');
const plateLabel = (page: Page, id: string) => worldMap(page).locator(`.map-label-plates[data-label="${id}"]`);
const attribution = (page: Page) => page.locator('.maplibregl-ctrl-attrib');
const legendBox = (page: Page) => page.locator('app-map-legend details');
const panelBox = (page: Page) => page.locator('app-map-layer-panel details');

const LAYERS_DE = ['Tektonische Platten', 'Pazifischer Feuerring'];
const LAYERS_EN = ['Tectonic plates', 'Pacific Ring of Fire'];

async function openPanel(page: Page, name = 'Ebenen'): Promise<void> {
  await panelToggle(page, name).click();
  await expect(layerSwitch(page, LAYERS_DE[0]).or(layerSwitch(page, LAYERS_EN[0]))).toBeVisible();
}

async function expectAllOff(page: Page, names = LAYERS_DE): Promise<void> {
  for (const name of names) await expect(layerSwitch(page, name)).not.toBeChecked();
}

/** Legende und Ebenen-Auswahl teilen sich eine Spalte und sind gleich breit (±1 px). */
async function expectSameWidth(page: Page): Promise<void> {
  await expect
    .poll(async () => {
      const [legend, layers] = await Promise.all([legendBox(page).boundingBox(), panelBox(page).boundingBox()]);
      return Math.abs(legend!.width - layers!.width);
    })
    .toBeLessThanOrEqual(1);
}

test.describe('Ebenen-Auswahl', () => {
  test('Start ohne Ebenen; Ebene zuschalten; Mehrere Ebenen zugleich', async ({ page }) => {
    let requests = 0;
    page.on('request', (r) => r.url().includes('/data/plates.json') && requests++);
    await openMap(page, { allVolcanoes: false });

    // Zugeklappt: keine Schalter sichtbar, keine Ebenendaten geladen.
    await expect(layerSwitch(page, 'Tektonische Platten')).toBeHidden();
    await openPanel(page);
    await expect(panel(page).getByRole('switch')).toHaveCount(2);
    await expectAllOff(page);
    expect(requests).toBe(0);
    await expect(worldMap(page).locator('.map-label')).toHaveCount(0);

    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(layerSwitch(page, 'Tektonische Platten')).toBeChecked();
    await expect(plateLabel(page, 'pacific').locator('.map-label-text')).toHaveText('Pazifische Platte');

    await layerSwitch(page, 'Pazifischer Feuerring').check();
    for (const name of LAYERS_DE) await expect(layerSwitch(page, name)).toBeChecked();
    await expect(plateLabel(page, 'pacific')).toBeAttached();

    // Ausschalten entfernt nur die betroffene Ebene.
    await layerSwitch(page, 'Tektonische Platten').uncheck();
    await expect(worldMap(page).locator('.map-label')).toHaveCount(0);
    await expect(layerSwitch(page, 'Pazifischer Feuerring')).toBeChecked();
    expect(requests).toBe(1);
  });

  test('Auswahl bleibt in der Sitzung; Plattennamen in der eingestellten Sprache', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    await openPanel(page);
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(plateLabel(page, 'pacific')).toBeAttached();

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'World map' }).click();
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });

    await openPanel(page, 'Layers');
    for (const name of LAYERS_EN) await expect(layerSwitch(page, name)).toBeVisible();
    await expect(layerSwitch(page, 'Tectonic plates')).toBeChecked();
    await expect(plateLabel(page, 'pacific').locator('.map-label-text')).toHaveText('Pacific Plate');
    await expect(panel(page).getByRole('button', { name: 'Explanation: Pacific Ring of Fire' })).toBeVisible();
    // „Start ohne Ebenen“ bei neuer Sitzung prüft der erste Test (jeder Test hat einen frischen Browser-Kontext).
  });

  test('verdeckt zugeklappt kaum die Karte, ist so breit wie die Legende und besteht axe mit offener Erklärung', { tag: '@layout' }, async ({ page }) => {
    // Mehrere Auf-/Zuklapp-Schritte plus axe: unter paralleler WebGL-Last knapp an 30 s.
    test.setTimeout(60_000);
    await openMap(page, { allVolcanoes: false });
    const collapsed = (await panel(page).boundingBox())!;
    const legend = (await page.getByText('Legende', { exact: true }).boundingBox())!;
    const viewport = page.viewportSize()!;
    // Unter der Legende, oben links, klein.
    expect(collapsed.y).toBeGreaterThanOrEqual(legend.y + legend.height);
    expect(collapsed.x).toBeLessThan(viewport.width / 2);
    expect(collapsed.width * collapsed.height).toBeLessThan(viewport.width * viewport.height * 0.05);

    // Gleich breit: beide zugeklappt, Legende offen, Ebenen offen.
    await expectSameWidth(page);
    await page.getByText('Legende', { exact: true }).click();
    await expect(page.getByText('Schildvulkan', { exact: true })).toBeVisible();
    await expectSameWidth(page);
    await page.getByText('Legende', { exact: true }).click();
    await expect(page.getByText('Schildvulkan', { exact: true })).toBeHidden();

    await openPanel(page);
    await expectSameWidth(page);
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(plateLabel(page, 'pacific')).toBeAttached();
    await panel(page).getByRole('button', { name: 'Erklärung: Pazifischer Feuerring' }).click();
    await expect(panel(page).getByRole('link', { name: 'Mehr im Bereich Vulkanwissen' })).toBeInViewport();

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
});

test.describe('Pazifischer Feuerring', () => {
  test('Vulkane bleiben bedienbar', async ({ page }) => {
    // Alle Vulkane, Drehen des Globus und Suche der Gruppe per Fokus: unter paralleler WebGL-Last über 30 s.
    test.setTimeout(60_000);
    await openMap(page, { reduceMotion: true });
    await openPanel(page);
    // Feuerring (Band im Canvas) und Plattennamen (DOM-Beschriftungen über dem Canvas) dürfen Klicks nicht abfangen.
    await layerSwitch(page, 'Pazifischer Feuerring').check();
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(plateLabel(page, 'pacific')).toBeAttached();
    await panelToggle(page).click();

    // Globus nach Osten drehen, bis Indonesien (im Band) vorne liegt; Klick muss die Gruppe erreichen.
    await dragMap(page, 0.85, 0.15);
    const indonesia = mapItem(page, await findCluster(page, 'bekanntester: Krakatau'));
    const before = await currentZoom(page);
    await indonesia.getByRole('button').click();
    await expect(indonesia).toHaveCount(0);
    expect(await currentZoom(page)).toBeGreaterThan(before);
  });
});

test.describe('Erklärung je Ebene', () => {
  test('Erklärung öffnen; Erklärung per Tastatur schließen', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    await openPanel(page);
    const info = panel(page).getByRole('button', { name: 'Erklärung: Pazifischer Feuerring' });
    await expect(info).toHaveAttribute('aria-expanded', 'false');

    // Maus: öffnen und wieder schließen.
    await info.click();
    await expect(info).toHaveAttribute('aria-expanded', 'true');
    const region = page.locator(`#${await info.getAttribute('aria-controls')}`);
    await expect(region).toBeVisible();
    await expect(region.getByText(/Pazifik/)).toBeVisible();
    const more = region.getByRole('link', { name: 'Mehr im Bereich Vulkanwissen' });
    await expect(more).toHaveAttribute('href', '/knowledge#ring-of-fire');
    await expect(
      panel(page).locator('#layer-info-plates').getByRole('link', { name: 'Mehr im Bereich Vulkanwissen', includeHidden: true }),
    ).toHaveAttribute('href', '/knowledge#plate-tectonics');
    await info.click();
    await expect(region).toBeHidden();

    // Tastatur: öffnen, Escape schließt, Fokus zurück auf dem Info-Symbol.
    await info.focus();
    await page.keyboard.press('Enter');
    await expect(region).toBeVisible();
    await more.focus();
    await page.keyboard.press('Escape');
    await expect(region).toBeHidden();
    await expect(info).toBeFocused();

    await info.click();
    await more.click();
    await expect(page).toHaveURL(/\/knowledge#ring-of-fire$/);
  });
});

test.describe('Ebenen barrierefrei bedienbar', () => {
  test('Ebene per Tastatur schalten', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    const summary = panelToggle(page);
    await summary.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    const plates = layerSwitch(page, 'Tektonische Platten');
    await expect(plates).toBeFocused();
    await page.keyboard.press('Space');
    await expect(plates).toBeChecked();
    await expect(page.getByRole('switch', { name: 'Tektonische Platten', checked: true })).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(panel(page).getByRole('button', { name: 'Erklärung: Tektonische Platten' })).toBeFocused();

    // Beschriftungen sind Dekoration: für Screenreader verborgen, nicht fokussierbar (Tab-Reihenfolge unverändert).
    const labels = worldMap(page).locator('.map-label');
    await expect(labels.first()).toBeAttached();
    expect(await labels.evaluateAll((els) => els.every((e) => e.getAttribute('aria-hidden') === 'true'))).toBe(true);
    await expect(labels.locator('a, button, input, [tabindex]')).toHaveCount(0);
  });
});

test.describe('Laden der Ebenendaten', () => {
  test('Erstes Einschalten', async ({ page }) => {
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    let requests = 0;
    await page.route(LAYER_DATA, async (route) => {
      requests++;
      await held;
      await route.continue().catch(() => undefined);
    });
    await openMap(page, { allVolcanoes: false });
    // Die Karte darf nicht neu aufgebaut werden: Merkmal am Canvas-Element überlebt das Laden.
    await page.locator('canvas.maplibregl-canvas').evaluate((c) => c.setAttribute('data-e2e-marker', '1'));
    expect(requests).toBe(0);

    await openPanel(page);
    await layerSwitch(page, 'Pazifischer Feuerring').check();
    await expect(layerStatus(page)).toHaveText('Ebene wird geladen …');
    await expect(layerSwitch(page, 'Pazifischer Feuerring')).toHaveAttribute('aria-busy', 'true');
    release();
    await expect(panel(page).locator('[role="status"]')).toHaveText('');
    await expect(layerSwitch(page, 'Pazifischer Feuerring')).toBeChecked();
    await expect(layerSwitch(page, 'Pazifischer Feuerring')).not.toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('canvas.maplibregl-canvas[data-e2e-marker="1"]')).toHaveCount(1);
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready');

    // Weitere Ebenen nutzen die geladenen Daten.
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(plateLabel(page, 'pacific')).toBeAttached();
    expect(requests).toBe(1);
  });

  test('Daten nicht erreichbar', async ({ page }) => {
    await page.route(LAYER_DATA, (route) => route.fulfill({ status: 503, body: '' }));
    await openMap(page, { allVolcanoes: false });
    await openPanel(page);
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(layerStatus(page)).toHaveText('Die Ebene kann im Moment nicht angezeigt werden.');
    await expectAllOff(page);
    await expect(worldMap(page).locator('.map-label')).toHaveCount(0);

    // Späteres Einschalten versucht es erneut.
    await page.unroute(LAYER_DATA);
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(plateLabel(page, 'pacific')).toBeAttached();
    await expect(layerSwitch(page, 'Tektonische Platten')).toBeChecked();
    await expect(panel(page).locator('[role="status"]')).toHaveText('');
  });
});

test.describe('Quellenangabe der Ebenen', () => {
  test('Quelle bei sichtbarer Ebene', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    await expect(attribution(page)).toContainText('Natural Earth');
    await expect(attribution(page)).not.toContainText('PB2002');

    await openPanel(page);
    await layerSwitch(page, 'Tektonische Platten').check();
    await expect(attribution(page)).toContainText(/PB2002.*ODC-BY 1\.0/);
    await expect(attribution(page)).not.toContainText('Courtillot');
    await expect(attribution(page).getByRole('link', { name: 'PB2002' })).toHaveAttribute(
      'href',
      'https://github.com/fraxen/tectonicplates',
    );

    await layerSwitch(page, 'Tektonische Platten').uncheck();
    await expect(attribution(page)).not.toContainText('PB2002');
  });
});

test.describe('Abschnitt „Quellen“', () => {
  test('Nachweis der Ebenendaten', async ({ page }) => {
    await page.goto('/settings');
    const plates = page.getByRole('link', { name: /^PB2002 – World tectonic plates and boundaries/ });
    await expect(plates).toHaveAccessibleName('PB2002 – World tectonic plates and boundaries (öffnet in neuem Tab)');
    await expect(plates).toHaveAttribute('href', 'https://github.com/fraxen/tectonicplates');
    await expect(
      page.getByText(/Peter Bird.*Hugo Ahlenius.*ODC-BY 1\.0.*Verlauf des Pazifischen Feuerrings und Lage der Plattennamen/),
    ).toBeVisible();
    await expect(page.getByText(/Courtillot/)).toHaveCount(0);

    const links = page.locator(
      'a[href="https://opendatacommons.org/licenses/by/1-0/"], a[href="https://doi.org/10.1029/2001GC000252"]',
    );
    await expect(links).toHaveCount(2);
    for (const link of [plates, links.nth(0), links.nth(1)]) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAccessibleName(/\(öffnet in neuem Tab\)$/);
    }
  });
});
