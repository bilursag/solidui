import type { Metadata } from 'next';
import { preload } from 'react-dom';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@bilursag/solidui-react';
import { SiteFooter, SiteHeader } from '@/components/site-header';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [site.author],
  creator: site.author.name,
  // Each page sets its canonical URL and social cards (lib/seo.ts); the card image comes from app/opengraph-image.tsx.
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

/** Structured data: tells search engines this is a code library, who made it and where it lives. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: site.name, url: site.url, description: site.description },
    {
      '@type': 'SoftwareSourceCode',
      name: site.name,
      description: site.description,
      url: site.url,
      codeRepository: site.github,
      programmingLanguage: ['TypeScript', 'React', 'React Native'],
      runtimePlatform: ['Web', 'iOS', 'Android'],
      license: 'https://opensource.org/licenses/MIT',
      keywords: site.keywords.join(', '),
      author: { '@type': 'Person', name: site.author.name, url: site.author.url },
    },
  ],
};

/**
 * The font files the first screen of every page renders with (Latin subsets):
 * Open Runde 500 and 600 for text, Montserrat for titles. Fonts in CSS are only
 * requested once the stylesheet is parsed and the page laid out; a preload in
 * <head> starts them with the stylesheet. Bundled with new URL(), they resolve
 * to the same hashed files the CSS uses, so nothing downloads twice.
 */
const criticalFonts = [
  new URL('@bilursag/solidui-react/fonts/open-runde-latin-500.woff2', import.meta.url),
  new URL('@bilursag/solidui-react/fonts/open-runde-latin-600.woff2', import.meta.url),
  new URL('@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2', import.meta.url),
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  for (const font of criticalFonts) {
    preload(font.href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-canvas font-rounded text-ink antialiased">
        <script
          type="application/ld+json"
          // Escaped so a "<" in the data can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-surface focus:px-4 focus:py-2 focus:shadow-raised"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="main">{children}</div>
          <SiteFooter />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
