import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Announcement, Button, Hero, HeroActions, HeroContent, HeroDescription, HeroTitle, HeroVisual } from '@bilursag/solidui-react';
import reactPackage from '@bilursag/solidui-react/package.json';
import { InstallCommand } from '../code';
import { ProductDemo } from './product-demo';

// The published version, major.minor ("0.17"), never written by hand.
const version = reactPackage.version.split('.').slice(0, 2).join('.');

/**
 * The homepage hero: what SolidUI is, the two actions, the install command and
 * a live product demo under it. A server component; only the install command
 * and the demo run on the client.
 */
export function HomeHero() {
  return (
    <Hero layout="centered" backdrop="grid" className="pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-12 lg-short:pt-6">
      {/* Visible from the first paint: no mk-rise entrance on the text (it started at opacity 0 and delayed mobile LCP
          by about a second). cn keeps the library's animate-mk-rise (tailwind-merge doesn't know it), so the override
          is !important rather than relying on utility order. The demo below keeps its entrance. */}
      <HeroContent className="w-full gap-5 animate-none!">
        <Announcement asChild tag={`v${version}`}>
          <Link href="/docs/time-picker">TimePicker, TagInput and FileUpload</Link>
        </Announcement>
        {/* The display size, from 38 px on a 375 px phone (two lines) to 64 px from 1024 px. */}
        <HeroTitle className="text-[clamp(2.375rem,1.375rem+4.2cqi,4rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
          <span className="block">One design system.</span>
          <span className="block text-ink-2">Web and native.</span>
        </HeroTitle>
        <HeroDescription className="max-w-[34rem]">
          Build accessible, beautifully consistent interfaces for React and React Native. Start with a single brand
          color.
        </HeroDescription>
        <div className="mt-2 flex w-full flex-col items-center gap-3 lg:w-auto lg:flex-row">
          <HeroActions className="w-full flex-col sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/docs/install">
                Get started <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="surface" className="w-full sm:w-auto">
              <Link href="/docs#group-Components">Explore components</Link>
            </Button>
          </HeroActions>
          <InstallCommand pkg="@bilursag/solidui-react" className="h-11 sm:h-10 lg:h-11" />
        </div>
      </HeroContent>
      {/* On short desktop screens (lg-short, globals.css) 48 px less space above the demo, so more of it shows in the first screen. */}
      <HeroVisual className="mt-2 max-w-[70rem] sm:mt-0 lg:-mt-4 lg-short:-mt-10">
        <ProductDemo />
      </HeroVisual>
    </Hero>
  );
}
