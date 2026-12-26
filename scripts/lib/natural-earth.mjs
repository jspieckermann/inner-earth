// Datensätze von Natural Earth für die Skripte der Kartenbilder.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

/** Datensatz von Natural Earth im Maßstab 1:10 Mio. (gemeinfrei), einmal geladen und dann aus dem Zwischenordner. */
export async function naturalEarth(name) {
  const file = `tmp/natural-earth/${name}.geojson`;
  if (!existsSync(file)) {
    const response = await fetch(`https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/${name}.geojson`);
    if (!response.ok) throw new Error(`Natural Earth ${name}: HTTP ${response.status}`);
    await mkdir('tmp/natural-earth', { recursive: true });
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
  }
  return JSON.parse(await readFile(file, 'utf8'));
}
