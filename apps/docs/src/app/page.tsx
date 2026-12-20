import type { Metadata } from 'next';
import { preload } from 'react-dom';
import { ComponentShowcase } from '@/components/home/component-showcase';
import { DemoBrandProvider } from '@/components/home/demo-brand';
import { DeveloperFeatures } from '@/components/home/developer-features';
import { FinalCta } from '@/components/home/final-cta';
import { HomeFooter } from '@/components/home/home-footer';
import { HomeHero } from '@/components/home/home-hero';
import { PlatformExperience } from '@/components/home/platform-experience';
import { ThemeBuilderPreview } from '@/components/home/theme-preview';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({ description: site.description, path: '/' });

/**
 * Geist (Latin) draws the hero's title, lead and the navigation, but CSS only
 * requests it once the stylesheet is parsed and the page laid out. Preloaded
 * here, on the homepage only, like the layout's fonts (same hashed file as the
 * CSS, so nothing downloads twice).
 */
const geist = new URL('@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', import.meta.url);

export default function HomePage() {
  preload(geist.href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <>
      <main>
        {/* The hero's demo, the showcase and the theme preview share one brand. */}
        <DemoBrandProvider>
          <HomeHero />
          <ComponentShowcase />
          <ThemeBuilderPreview />
        </DemoBrandProvider>
        {/* The rest keeps the site's neutral brand. */}
        <PlatformExperience />
        <DeveloperFeatures />
        <FinalCta />
      </main>
      {/* The homepage's own footer; the layout's SiteFooter renders nothing on "/". */}
      <HomeFooter />
    </>
  );
}
