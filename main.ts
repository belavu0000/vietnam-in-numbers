import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-frontend.ts';

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDirectory, { recursive: true });
for (const directory of ['app', 'screenshots']) {
  const destination = join(outputDirectory, directory);
  if (resolve(directory) !== resolve(destination)) cpSync(directory, destination, { recursive: true });
}
const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 };
writeFileSync(join(outputDirectory, 'dossier.json'), buildDossier(outputDirectory, caps));
