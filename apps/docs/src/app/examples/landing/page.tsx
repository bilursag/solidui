import type { Metadata } from 'next';
import { createTheme, themeToCss } from '@bilursag/solidui-tokens';
import { LandingExample } from '@/components/landing-example';

export const metadata: Metadata = {
  title: 'Landing page example',
  description: 'A full landing page made with the SolidUI marketing components, with a brand switcher.',
  // Encore is a fictional brand: public and linked from the docs, but kept out of search results (and of the
  // sitemap). follow, so its links still count; robots.txt must keep allowing it for crawlers to read this.
  robots: { index: false, follow: true },
};

// The example's starting brand in the server HTML, so the first paint already has it;
// the brand switcher then overrides it on <html>.
const css = themeToCss(createTheme({ brand: { light: '#0053cc', dark: '#1f6bff' } }));

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <LandingExample />
    </>
  );
}
