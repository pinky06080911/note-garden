import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoDir = path.resolve(appDir, '..');
const webDir = path.join(appDir, 'web');

const gamePages = [
  'note-garden.html',
  'rhythm-garden.html',
  'instrument-garden.html',
  'basic-theory-garden.html'
];

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });
await cp(path.join(appDir, 'src', 'index.html'), path.join(webDir, 'index.html'));

for (const page of gamePages) {
  await cp(path.join(repoDir, page), path.join(webDir, page));
}

console.log('Prepared the Music Explorer app pages in ios-app/web.');
