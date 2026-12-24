// Finds an app image by the name the app list uses ("breathebody/01"): a file
// under src/assets/apps, whatever its extension.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/apps/**/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

export function appImage(name: string): ImageMetadata {
  const key = Object.keys(files).find((k) => k.replace(/\.[a-z]+$/, '') === `../assets/apps/${name}`);
  if (!key) throw new Error(`No image at src/assets/apps/${name}.(png|jpg|webp). Check src/data/apps.ts.`);
  return files[key];
}
