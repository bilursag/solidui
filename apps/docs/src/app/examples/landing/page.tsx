import type { Metadata } from 'next';
import { createTheme, themeToCss } from '@bilursag/solidui-tokens';
import { LandingExample } from '@/components/landing-example';

export const metadata: Metadata = {
  title: 'Landing page example',
  description: 'A full landing page made with the SolidUI marketing components, with a brand switcher.',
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
