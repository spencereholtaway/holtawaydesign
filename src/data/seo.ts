// Structured data (schema.org JSON-LD) for the app pages, so search engines
// and AI tools read each page as an app with a price, platforms and an App
// Store link rather than as a plain web page. Base.astro puts it in <head>.
import { APPS } from './apps';
import { APP_STORE, type AppSlug } from './appstore';

const SITE = 'https://www.holtawaydesign.com';

export const AUTHOR = { '@type': 'Person', name: 'Spencer Holtaway', url: `${SITE}/` };

interface AppInfo {
  /** The name as the App Store lists it, if it differs from APPS. */
  name?: string;
  path: string;
  description: string;
  /** schema.org types, e.g. ['MobileApplication'] or ['VideoGame', 'MobileApplication']. */
  type: string[];
  /** schema.org applicationCategory, e.g. 'HealthApplication'. */
  category: string;
  /** e.g. 'iOS' or 'iOS, iPadOS, macOS, tvOS'. */
  os: string;
  features: string[];
  /** Search phrases the page is about, for schema.org `keywords`. */
  keywords: string[];
  /** For an app that isn't in APPS (the Mac apps): its App Store link once live, and its price, e.g. '$9.99'. */
  store?: string | null;
  price?: string;
}

/** SoftwareApplication JSON-LD for an app on the App Store. Price and link come from APPS and APP_STORE. */
export function appSchema(slug: AppSlug | null, info: AppInfo) {
  const store = slug ? APP_STORE[slug] : (info.store ?? null);
  const price = slug ? APPS[slug].price : (info.price ?? null);
  const amount = price === 'Free' ? '0' : price?.replace('$', '');
  return {
    '@context': 'https://schema.org',
    '@type': info.type,
    name: info.name ?? (slug ? APPS[slug].name : undefined),
    description: info.description,
    url: `${SITE}${info.path}`,
    applicationCategory: info.category,
    operatingSystem: info.os,
    featureList: info.features,
    keywords: info.keywords.join(', '),
    inLanguage: 'en',
    author: AUTHOR,
    creator: AUTHOR,
    publisher: AUTHOR,
    ...(store && { downloadUrl: store, installUrl: store, sameAs: [store] }),
    ...(store &&
      amount && {
        offers: { '@type': 'Offer', price: amount, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: store },
      }),
  };
}

export interface Faq {
  /** Plain text. */
  q: string;
  /** HTML: may hold <a> links and entities like &amp;. Written here, never user input. */
  a: string;
}

/** FAQPage JSON-LD from the same questions the page shows. */
export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&') },
  })),
});
