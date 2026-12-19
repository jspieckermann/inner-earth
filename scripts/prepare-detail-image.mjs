// Übernimmt das Kopfbild einer Vulkan-Detailseite von Wikimedia Commons: prüft die Lizenz (nur gemeinfrei, CC0,
// CC BY, CC BY-SA), schneidet das Bild im Seitenverhältnis 3:2 um den Fokuspunkt zu, schreibt
// public/images/volcanoes/<id>/header-{800,1600}.webp und src/app/features/volcano-detail/content/<id>-image.ts mit
// Bildnachweis und Quelleneintrag. Den Alternativtext schreibt die Redaktion selbst.
//
// Aufruf: node scripts/prepare-detail-image.mjs <id> "File:<Dateiname>" [--focus x,y] [--out <Ordner>] [--meta-only]
//   --focus  Fokuspunkt als Anteile der Bildbreite und -höhe (Standard 0.5,0.5)
//   --out    alles in diesen Ordner statt ins Projekt schreiben (zum Ausprobieren)
//   --meta-only  nur <id>-image.ts neu schreiben (Lizenz, Urheber); die vorhandenen Bilder bleiben unverändert
//   --author "<Name>"  Urheber für Bildnachweis und Quelle statt der Angabe aus Commons, wenn diese unklar ist
//            (z. B. „Jim Peaco, NPS (Yellowstone National Park)“ statt des Flickr-Kontos); nur mit Beleg verwenden
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { cropBox, imageMeta, imageModule, parseFocus, WIDTHS } from './lib/commons-image.mjs';

const USER_AGENT = 'InsideEarthTools/1.0 (detail page image import)';
const API = 'https://commons.wikimedia.org/w/api.php';

function option(name) {
  const index = process.argv.indexOf(name);
  return index > 0 ? process.argv[index + 1] : undefined;
}

async function fetchOk(url) {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response;
}

async function main() {
  const [id, fileTitle] = process.argv.slice(2);
  if (!id || !fileTitle?.startsWith('File:')) {
    throw new Error('Aufruf: node scripts/prepare-detail-image.mjs <id> "File:<Dateiname>" [--focus x,y] [--out <Ordner>] [--meta-only] [--author "<Name>"]');
  }
  const focus = parseFocus(option('--focus'));
  const out = option('--out');

  const query = new URLSearchParams({
    action: 'query',
    titles: fileTitle,
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    format: 'json',
    formatversion: '2',
  });
  const data = await (await fetchOk(`${API}?${query}`)).json();
  const info = data.query?.pages?.[0]?.imageinfo?.[0];
  if (!info) throw new Error(`Datei nicht gefunden: ${fileTitle}`);
  const meta = imageMeta(info, fileTitle, option('--author'));

  const imageDir = out ?? join('public/images/volcanoes', id);
  let size;
  if (process.argv.includes('--meta-only')) {
    const { width, height } = await sharp(join(imageDir, `header-${WIDTHS.at(-1)}.webp`)).metadata();
    size = { width, height };
  } else {
    const original = Buffer.from(await (await fetchOk(meta.fileUrl)).arrayBuffer());
    const box = cropBox(meta.width, meta.height, focus);
    await mkdir(imageDir, { recursive: true });
    for (const width of WIDTHS) {
      const result = await sharp(original).extract(box).resize({ width }).webp({ quality: 80 }).toFile(join(imageDir, `header-${width}.webp`));
      size = { width: result.width, height: result.height };
    }
  }

  const moduleFile = join(out ?? 'src/app/features/volcano-detail/content', `${id}-image.ts`);
  await writeFile(moduleFile, imageModule(id, meta, size));
  console.log(`${moduleFile}: ${meta.title} – ${meta.artist}, ${meta.license.en} (${size.width}×${size.height})`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
