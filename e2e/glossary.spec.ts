import AxeBuilder from '@axe-core/playwright';
import { expect, Locator, Page, test } from '@playwright/test';
import { mainNav, marker, openMap } from './support/map';

/** Detailseite ohne WebGL; „Lahar“ steht im Abschnitt „Aufbau“. */
const PINATUBO = '/volcano/pinatubo';

const heading = (page: Page) => page.getByRole('heading', { level: 1 });
const section = (page: Page, name: string) => page.getByRole('region', { name, exact: true });
const card = (page: Page, name: string) => page.getByRole('dialog', { name, exact: true });
const term = (page: Page, region: string, name: string) =>
  section(page, region).getByRole('button', { name, exact: true }).first();

/**
 * Holt den Begriff ins Bild und wartet, bis das Scroll-Ereignis durch ist. Beim Scrollen schließt die Karte; scrollt erst
 * der Klick den Begriff herein, kann sein Ereignis die gerade geöffnete Karte wieder schließen.
 */
const bringIntoView = (button: Locator) =>
  button.evaluate(async (element) => {
    element.scrollIntoView({ block: 'center' });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });

test.describe('Glossarseite', () => {
  test('Glossar öffnen; Zum Buchstaben springen; Vom Glossar ins Kapitel', async ({ page }) => {
    await page.goto('/knowledge');
    await page.getByRole('link', { name: 'Glossar', exact: true }).click();
    await expect(page).toHaveURL(/\/knowledge\/glossary$/);
    await expect(heading(page)).toHaveText('Glossar');
    await expect(page.getByRole('link', { name: 'Alle Kapitel' })).toBeVisible();

    await page.getByRole('navigation', { name: 'Zum Buchstaben springen' }).getByRole('link', { name: 'L', exact: true }).click();
    const letter = page.getByRole('heading', { level: 2, name: 'L', exact: true });
    await expect(letter).toBeFocused();
    await expect(letter).toBeInViewport();
    const terms = section(page, 'L').getByRole('term');
    await expect(terms.filter({ hasText: /^\s*Lahar\s*$/ })).toBeVisible();
    await expect(terms.filter({ hasText: /^\s*Lava\s*$/ })).toBeVisible();

    await page.getByRole('link', { name: 'Kapitel: Was ein Vulkan ausstößt (Lahar)' }).click();
    await expect(page).toHaveURL(/\/knowledge\/what-volcanoes-eject#lahars$/);
    const target = page.getByRole('heading', { level: 2, name: 'Lahare: Ströme aus Schlamm' });
    await expect(target).toBeFocused();
    await expect(target).toBeInViewport();
  });

  test('Adresse eines Begriffs', async ({ page }) => {
    await page.goto('/knowledge/glossary#lahar');
    const entry = page.getByRole('term').filter({ hasText: /^\s*Lahar\s*$/ });
    await expect(entry).toBeFocused();
    await expect(entry).toBeInViewport();
  });

  test('Glossar auf Englisch', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'Volcano knowledge' }).click();
    await page.getByRole('link', { name: 'Glossary', exact: true }).click();
    await expect(heading(page)).toHaveText('Glossary');
    await expect(page.getByRole('term').filter({ hasText: /^\s*Ash column\s*$/ })).toBeVisible();
    const names = (await page.getByRole('term').allTextContents()).map((name) => name.trim());
    expect(names).toEqual([...names].sort(new Intl.Collator('en').compare));
  });
});

test.describe('Erklärung eines Begriffs', () => {
  test('Begriff auf einer Detailseite; Klick daneben; erneutes Auslösen; Zweiter Begriff', async ({ page }) => {
    await page.goto(PINATUBO);
    const lahar = term(page, 'Aufbau', 'Lahar');
    await expect(lahar).toHaveAttribute('aria-expanded', 'false');
    await lahar.click();
    await expect(card(page, 'Lahar')).toContainText('Schlammstrom aus Wasser und vulkanischem Gestein');
    await expect(lahar).toHaveAttribute('aria-expanded', 'true');
    await expect(page).toHaveURL(/\/volcano\/pinatubo$/);

    await lahar.click();
    await expect(card(page, 'Lahar')).toBeHidden();
    await lahar.click();
    await page.mouse.click(5, 400);
    await expect(card(page, 'Lahar')).toBeHidden();
    await expect(lahar).toHaveAttribute('aria-expanded', 'false');

    // Zweiter Begriff: Er steht über dem ersten, damit dessen Karte (darunter) ihn nicht verdeckt.
    const magma = term(page, 'Entstehung', 'Magma');
    const trenches = term(page, 'Entstehung', 'Subduktion');
    await bringIntoView(trenches);
    await trenches.click();
    await expect(card(page, 'Subduktion')).toBeVisible();
    await magma.click();
    await expect(card(page, 'Magma')).toBeVisible();
    await expect(card(page, 'Subduktion')).toBeHidden();
    await expect(page.getByRole('dialog')).toHaveCount(1);
  });

  test('Erklärung per Tastatur; Link in der Erklärung erreichen', async ({ page }) => {
    await page.goto(PINATUBO);
    const lahar = term(page, 'Aufbau', 'Lahar');
    await bringIntoView(lahar);
    await lahar.focus();
    // Mit der Tabulatortaste erreichbar: einen Schritt zurück und wieder vor.
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(lahar).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(card(page, 'Lahar')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(card(page, 'Lahar')).toBeHidden();
    await expect(lahar).toBeFocused();

    await page.keyboard.press('Space');
    await expect(card(page, 'Lahar')).toBeVisible();
    await page.keyboard.press('Tab');
    const more = card(page, 'Lahar').getByRole('link', { name: /^Mehr dazu ?: Lahar$/ });
    await expect(more).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(card(page, 'Lahar')).toBeHidden();
    await expect(lahar).toBeFocused();
  });

  test('Karte vollständig im Bildschirm; offene Karte ohne axe-Verstöße', { tag: '@layout' }, async ({ page }) => {
    await page.goto(PINATUBO);
    const terms = page.getByRole('main').locator('button[aria-haspopup="dialog"]');
    await expect(terms.first()).toBeVisible();
    const { width, height } = page.viewportSize()!;
    // Jeder Begriff der Seite, damit auch die am rechten Rand dabei sind.
    for (const button of await terms.all()) {
      await bringIntoView(button);
      await button.click();
      const open = page.getByRole('dialog');
      await expect(open).toBeVisible();
      const box = (await open.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(box.y + box.height).toBeLessThanOrEqual(height);
      await page.keyboard.press('Escape');
      await expect(open).toBeHidden();
    }

    await bringIntoView(term(page, 'Aufbau', 'Lahar'));
    await term(page, 'Aufbau', 'Lahar').click();
    await expect(card(page, 'Lahar')).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });

  test('Escape auf der Karte schließt nur die Erklärung, nicht die Vorschau', async ({ page }) => {
    test.setTimeout(60_000);
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    await marker(page, 'Santorin').focus();
    await page.keyboard.press('Enter');
    const preview = page.getByRole('region', { name: 'Santorin' });
    const type = preview.getByRole('button', { name: 'Caldera', exact: true });
    await type.click();
    await expect(card(page, 'Caldera')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(card(page, 'Caldera')).toBeHidden();
    await expect(preview).toBeVisible();
    await expect(type).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(preview).toBeHidden();
  });
});

test.describe('Texte auch ohne Glossar lesbar', () => {
  test('Glossar nicht ladbar', async ({ page }) => {
    // Der Dateiname des nachgeladenen Glossars ist nicht vorhersagbar; er wird an einem Satz daraus erkannt.
    let blocked = 0;
    await page.route(/\.js(\?.*)?$/, async (route) => {
      const response = await route.fetch();
      if (!(await response.text()).includes('Mudflow of water and volcanic rock')) return route.fulfill({ response });
      blocked++;
      return route.abort();
    });
    await page.goto(PINATUBO);
    await expect(heading(page)).toHaveText('Pinatubo');
    await expect.poll(() => blocked).toBeGreaterThan(0);
    await expect(section(page, 'Vulkan & Mensch').getByRole('paragraph').filter({ hasText: /Schlammströme/ }).first()).toBeVisible();
    await expect(page.getByRole('main').locator('button[aria-haspopup="dialog"]')).toHaveCount(0);
    await expect(page.getByRole('alert')).toHaveCount(0);
  });
});
