import Link from 'next/link';
import { ArrowRight, Github } from 'lucide-react';
import { Button, HeroActions, Section, SectionDescription, SectionTitle } from '@bilursag/solidui-react';
import { site } from '@/lib/site';
import { FinalCtaInstall } from './final-cta-install';

/**
 * The homepage's last push, before the footer: a graphite band (the `dark`
 * tone, the same in both site themes) with the title and the two actions on
 * the left and the install command on the right, over a faint grid that fades
 * in from the right. Lined up to the left, so it closes the page rather than
 * repeating the centered hero. A server component; the install runs on the client.
 */
export function FinalCta() {
  return (
    <Section aria-labelledby="start-title" tone="dark" className="overflow-hidden border-t border-mk-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(color-mix(in_oklab,var(--sui-ink)_7%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--sui-ink)_7%,transparent)_1px,transparent_1px)] bg-size-[56px_56px] bg-position-[right_top] mask-[linear-gradient(to_left,black,transparent_70%)]"
      />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
        <div className="flex flex-col items-start gap-5">
          <SectionTitle id="start-title" className="max-w-[14ch] text-mk-h1">
            Start building with SolidUI.
          </SectionTitle>
          <SectionDescription>From your first component to a complete product.</SectionDescription>
          <HeroActions className="mt-3 w-full flex-col sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/docs/install">
                Get started <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <a href={site.github}>
                <Github /> View on GitHub
              </a>
            </Button>
          </HeroActions>
        </div>
        <FinalCtaInstall />
      </div>
    </Section>
  );
}
