// The app list (src/data/apps.ts) as JSON, newest featured first. Image URLs
// are absolute. `null` means the site doesn't have that value yet.
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { APPS_BY_FEATURED, type AppImage } from '../data/apps';
import { appImage } from '../lib/app-images';

export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;

  async function image(name: string, alt?: string) {
    const src = appImage(name);
    const img = await getImage({ src, width: Math.min(src.width, 1600), format: 'webp', quality: 80 });
    return { url: abs(img.src), width: img.attributes.width, height: img.attributes.height, ...(alt !== undefined && { alt }) };
  }
  const withAlt = (i: AppImage) => image(i.name, i.alt);

  const apps = await Promise.all(
    APPS_BY_FEATURED.map(async (a) => ({
      name: a.name,
      slug: a.slug,
      tagline: a.tagline,
      url: abs(`/${a.slug}`),
      icon: a.icon ? await image(a.icon) : null,
      hero: await withAlt(a.hero),
      screenshots: await Promise.all(a.screenshots.map(withAlt)),
      platform: a.platform,
      categories: a.categories,
      status: a.status,
      appStoreUrl: a.appStoreUrl,
      instagramUrl: a.instagramUrl,
      dateFeatured: a.dateFeatured,
    })),
  );

  return new Response(JSON.stringify({ apps }, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
