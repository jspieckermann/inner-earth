import { expect, Locator, Page, test } from '@playwright/test';
import { marker, openMap } from './support/map';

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

// Hervorhebung, „Mehr erfahren“ und Detailseite folgen gemeinsam der Liste fertiger Seiten: Der Vesuv steht darauf,
// der Fuji (Startauswahl) nicht. Dass jede Seite der Liste lädt, prüft der datengetriebene Test in volcano-detail.spec.ts.
test.describe('Fertige Detailseite', () => {
  test('Neue Seite wird sichtbar; Startauswahl ohne fertige Seite', async ({ page }) => {
    // Bekannteste Vulkane: Vesuv und Fuji liegen als einzelne Marker auf der Karte.
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    const vesuvius = await symbolEmphasis(marker(page, 'Vesuv'));
    const fuji = await symbolEmphasis(marker(page, 'Fuji'));
    expect(vesuvius.size).toBeGreaterThan(fuji.size);
    expect(vesuvius.stroke).toBeGreaterThan(fuji.stroke);

    await expect(await previewLink(page, 'Vesuv')).toHaveAttribute('href', /\/volcano\/vesuvius$/);
    await expect(await previewLink(page, 'Fuji')).toHaveCount(0);

    await page.goto('/volcano/fuji');
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toBeVisible();
  });
});
