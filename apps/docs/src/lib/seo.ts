import type { Metadata } from 'next';
import { site } from './site';

const ogImage = { url: '/opengraph-image', width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

/**
 * Metadata for one page: its title, description, canonical URL and social
 * cards. A page's openGraph and twitter replace the layout's whole objects
 * (they are not merged), so the shared fields are set again here.
 */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const full = title ? `${title} · ${site.name}` : `${site.name} — ${site.tagline}`;
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    // Pages that set openGraph don't inherit app/opengraph-image, so it's named here. On the home page the
    // file-based image takes precedence over this one (same image, no duplicate tag).
    openGraph: { type: 'website', siteName: site.name, locale: 'en_US', title: full, description, url: path, images: [ogImage] },
    twitter: { card: 'summary_large_image', title: full, description, images: [ogImage] },
  };
}
