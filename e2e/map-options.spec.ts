import { expect, Page, test } from '@playwright/test';
import {
  clusters,
  emptyMapPoint,
  openMap,
  optionsButton,
  optionsPanel,
  showAllSwitch,
} from './support/map';

const sectionHeadings = (page: Page) => optionsPanel(page).getByRole('heading', { level: 2 });
const adjustedDot = (page: Page) => page.locator('app-map-options [data-adjusted]');
const ringOfFire = (page: Page) => optionsPanel(page).getByRole('switch', { name: 'Pazifischer Feuerring' });

test.describe('Kartenoptionen', () => {
  test('Freie Karte beim Start; Panel öffnen; Smartphone', { tag: '@layout' }, async ({ page }, info) => {
    // Szenario „Smartphone“: 375 × 667 px.
    if (info.project.name === 'mobile') await page.setViewportSize({ width: 375, height: 667 });
    await openMap(page, { allVolcanoes: false });
    const viewport = page.viewportSize()!;

    // Nur der runde Button oben links; keine Legende, keine Ebenen-Auswahl, kein Schalter.
    const button = optionsButton(page);
    await expect(button).toHaveAccessibleName('Kartenoptionen');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAttribute('aria-controls', 'map-options-panel');
    await expect(optionsPanel(page)).toBeHidden();
    await expect(page.getByRole('switch')).toHaveCount(0);
    await expect(page.locator('app-map-legend')).toBeHidden();
    const b = (await button.boundingBox())!;
    expect(b.x).toBeLessThan(viewport.width / 4);
    expect(b.y).toBeLessThan(viewport.height / 4);
    expect(b.width).toBeGreaterThanOrEqual(44);
    expect(b.height).toBeGreaterThanOrEqual(44);
    expect(Math.abs(b.width - b.height)).toBeLessThanOrEqual(1);

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(sectionHeadings(page)).toHaveText(['Ansicht', 'Ebenen', 'Legende']);

    // Vollständig im Bildschirm; alle Abschnitte (bis zur aufgeklappten Symbolliste) erreichbar.
    const p = (await optionsPanel(page).boundingBox())!;
    expect(p.x).toBeGreaterThanOrEqual(0);
    expect(p.y).toBeGreaterThanOrEqual(0);
    expect(p.x + p.width).toBeLessThanOrEqual(viewport.width);
    expect(p.y + p.height).toBeLessThanOrEqual(viewport.height);
    for (const heading of await sectionHeadings(page).all()) {
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeInViewport();
    }
    await optionsPanel(page).getByText('Alle Symbole', { exact: true }).click();
    const last = optionsPanel(page).getByText('Vulkankomplex', { exact: true });
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport();
  });

  test('Panel schließen; Markierung bei aktiven Optionen; Klick auf die Karte', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    const button = optionsButton(page);

    // Escape schließt, der Fokus liegt auf dem Button.
    await button.click();
    await expect(optionsPanel(page)).toBeVisible();
    await showAllSwitch(page).focus();
    await page.keyboard.press('Escape');
    await expect(optionsPanel(page)).toBeHidden();
    await expect(button).toBeFocused();
    await expect(adjustedDot(page)).toHaveCount(0);

    // Feuerring an, Panel per Button schließen: Markierung und geänderter Name.
    await button.click();
    await ringOfFire(page).check();
    await button.click();
    await expect(optionsPanel(page)).toBeHidden();
    await expect(button).toBeFocused();
    await expect(adjustedDot(page)).toBeVisible();
    await expect(button).toHaveAccessibleName('Kartenoptionen, Anpassungen aktiv');

    // Feuerring wieder aus (Alle Vulkane ist aus): Markierung verschwindet.
    await button.click();
    await ringOfFire(page).uncheck();
    await expect(adjustedDot(page)).toHaveCount(0);
    await expect(button).toHaveAccessibleName('Kartenoptionen');

    // Klick auf eine freie Stelle der Karte schließt das Panel.
    const point = await emptyMapPoint(page, 0.6, 0.3);
    await page.mouse.click(point.x, point.y);
    await expect(optionsPanel(page)).toBeHidden();
  });
});

test.describe('Kartenoptionen barrierefrei bedienbar', () => {
  test('Per Tastatur öffnen; Schalter per Tastatur', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    const button = optionsButton(page);

    // Tabulatortaste bis zum Button (davor liegen Sprunglink und Navigation).
    for (let i = 0; i < 20 && !(await button.evaluate((el) => el === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Kartenoptionen', expanded: true })).toBeFocused();

    // Nächste Tabulatortaste: Schalter „Alle Vulkane“; Leertaste schaltet ihn ein.
    await page.keyboard.press('Tab');
    const toggle = showAllSwitch(page);
    await expect(toggle).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.getByRole('switch', { name: /^Alle Vulkane/, checked: true })).toBeFocused();
    await expect(clusters(page).first()).toBeAttached({ timeout: 15_000 });
    // Zielfläche: die ganze Beschriftung (label) schaltet, mindestens 24 × 24.
    const target = (await toggle.locator('xpath=ancestor::label').boundingBox())!;
    expect(target.width).toBeGreaterThanOrEqual(24);
    expect(target.height).toBeGreaterThanOrEqual(24);
  });
});
