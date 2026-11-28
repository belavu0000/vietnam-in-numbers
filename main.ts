import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryDirectory = dirname(fileURLToPath(import.meta.url));
mkdirSync(outputDirectory, { recursive: true });
for (const directory of ['app', 'screenshots']) {
  const source = join(entryDirectory, directory);
  const destination = join(outputDirectory, directory);
  if (resolve(source) !== resolve(destination)) cpSync(source, destination, { recursive: true });
}
const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 };
writeFileSync(join(outputDirectory, 'dossier.json'), buildDossier(outputDirectory, caps));
