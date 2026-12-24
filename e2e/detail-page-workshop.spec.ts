import { expect, Locator, Page, test } from '@playwright/test';
import { marker, openMap, zoomInAt, zoomToVolcano } from './support/map';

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

// Hervorhebung und „Mehr erfahren“ folgen gemeinsam der Liste fertiger Seiten: Der Vesuv steht darauf, die benachbarte
// Ischia nicht (alle Vulkane der Startauswahl haben inzwischen eine Seite). Dass jede Seite der Liste lädt, prüft der datengetriebene Test
// in volcano-detail.spec.ts; die Platzhalterseite für Vulkane ohne Seite prüft shell.spec.ts.
test.describe('Fertige Detailseite', () => {
  test('Neue Seite wird sichtbar; Startauswahl ohne fertige Seite; Vulkan mit Detailseite hervorgehoben', async ({ page }) => {
    const pageless = 'Ischia';
    await openMap(page, { reduceMotion: true });
    await zoomToVolcano(page, 'Vesuv');
    await zoomInAt(page, marker(page, 'Vesuv'), 7);
    const vesuvius = await symbolEmphasis(marker(page, 'Vesuv'));
    const plain = await symbolEmphasis(marker(page, pageless));
    expect(vesuvius.size).toBeGreaterThan(plain.size);
    expect(vesuvius.stroke).toBeGreaterThan(plain.stroke);
    // Campi Flegrei (ebenfalls fertig, gleicher Status) ist genauso hervorgehoben.
    expect(await symbolEmphasis(marker(page, 'Campi Flegrei'))).toEqual(vesuvius);

    await expect(await previewLink(page, 'Vesuv')).toHaveAttribute('href', /\/volcano\/vesuvius$/);
    await expect(await previewLink(page, pageless)).toHaveCount(0);
  });
});
