import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button, Eyebrow, Section, SectionDescription, SectionHeader, SectionTitle } from '@bilursag/solidui-react';
import { ShowcaseBrandPicker, ShowcaseGrid } from './showcase-grid';

/**
 * The homepage's component showcase, right after the hero: six small working
 * compositions of core components. The section wears the Marketing look; the
 * examples keep the core look and the demos' brand. A server component; the
 * grid runs on the client.
 */
export function ComponentShowcase() {
  return (
    <Section aria-labelledby="showcase-title" spacing="none" className="pb-20 pt-4 sm:pb-24 lg:pb-28">
      <div className="flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader align="start">
            <Eyebrow>Components</Eyebrow>
            <SectionTitle id="showcase-title">Small pieces. Complete experiences.</SectionTitle>
            <SectionDescription>
              From everyday controls to complex interactions, build consistent interfaces with components that work
              together.
            </SectionDescription>
          </SectionHeader>
          <ShowcaseBrandPicker />
        </div>
        <ShowcaseGrid />
        <div className="flex justify-center">
          <Button asChild variant="surface" size="lg">
            <Link href="/docs#group-Components">
              Explore all components <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
