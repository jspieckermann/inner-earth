import { expect, Locator, Page, test } from '@playwright/test';
import { marker, openMap } from './support/map';
import { NO_TOP_VOLCANO_WITHOUT_PAGE, TOP_WITHOUT_PAGE } from './support/volcanoes';

/** Sichtbare Größe des Marker-Symbols und stärkster Rand (Hervorhebung der Vulkane mit fertiger Detailseite). */
function symbolEmphasis(target: Locator) {
  return target.evaluate((button) => {
    const svg = button.querySelector('svg')!;
    const strokes = [...svg.querySelectorAll('*')].map((el) => parseFloat(getComputedStyle(el).strokeWidth) || 0);
    return { size: svg.getBoundingClientRect().width, stroke: Math.max(...strokes) };
  });
}

async function previewLink(page: Page, name: string): Promise<Locator> {
  await marker(page, name).focus();
  await page.keyboard.press('Enter');
  const card = page.getByRole('region', { name });
  await expect(card).toBeVisible();
  return card.getByRole('link', { name: /^Mehr erfahren/ });
}

// Hervorhebung und „Mehr erfahren“ folgen gemeinsam der Liste fertiger Seiten: Der Vesuv steht darauf, ein Vulkan der
// Startauswahl ohne Seite (aus den Daten gewählt) nicht. Dass jede Seite der Liste lädt, prüft der datengetriebene Test
// in volcano-detail.spec.ts; die Platzhalterseite für Vulkane ohne Seite prüft shell.spec.ts.
test.describe('Fertige Detailseite', () => {
  test.skip(TOP_WITHOUT_PAGE.length === 0, NO_TOP_VOLCANO_WITHOUT_PAGE);

  test('Neue Seite wird sichtbar; Startauswahl ohne fertige Seite', async ({ page }) => {
    const pageless = TOP_WITHOUT_PAGE[0].name.de;
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    const vesuvius = await symbolEmphasis(marker(page, 'Vesuv'));
    const plain = await symbolEmphasis(marker(page, pageless));
    expect(vesuvius.size).toBeGreaterThan(plain.size);
    expect(vesuvius.stroke).toBeGreaterThan(plain.stroke);

    await expect(await previewLink(page, 'Vesuv')).toHaveAttribute('href', /\/volcano\/vesuvius$/);
    await expect(await previewLink(page, pageless)).toHaveCount(0);
  });
});
