// Copies the production build into the Laravel backend so one PHP host serves both the site and the API:
//   dist/index.html  ->  ../api/public/app.html   (Laravel injects SEO tags into this file)
//   dist/assets/*    ->  ../api/public/assets/*
//   dist/*.png|jpg   ->  ../api/public/*           (favicons, share image, logo)
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, copyFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const target = resolve(root, '..', 'api', 'public');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found. Run "npm run build" first.');
  process.exit(1);
}

mkdirSync(target, { recursive: true });
rmSync(join(target, 'assets'), { recursive: true, force: true });
cpSync(join(dist, 'assets'), join(target, 'assets'), { recursive: true });
copyFileSync(join(dist, 'index.html'), join(target, 'app.html'));

for (const f of readdirSync(dist)) {
  const p = join(dist, f);
  if (f !== 'index.html' && f !== 'assets' && statSync(p).isFile()) copyFileSync(p, join(target, f));
}
console.log('Frontend copied to', target);
