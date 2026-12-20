import Link from 'next/link';
import { Accessibility, ArrowRight, Braces, Layers, Palette, Scale, Wind, type LucideIcon } from 'lucide-react';
import { Eyebrow, Section, SectionDescription, SectionHeader, SectionTitle } from '@bilursag/solidui-react';
import { site } from '@/lib/site';

function C({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[0.8125rem] text-ink">{children}</code>;
}

type Feature = {
  icon: LucideIcon;
  title: string;
  body: React.ReactNode;
  link?: { href: string; label: string };
};

// Each line is true of the packages as published; nothing about size, speed or popularity.
const features: Feature[] = [
  {
    icon: Braces,
    title: 'TypeScript',
    body: (
      <>
        Written in TypeScript. Every component exports its props type, and variants and sizes are string unions your
        editor completes.
      </>
    ),
  },
  {
    icon: Accessibility,
    title: 'Accessible behavior',
    body: (
      <>
        On the web, dialogs, menus, selects and tabs build on Radix primitives for focus and keyboard handling. On
        both platforms, Field connects each control to its label, hint and error.
      </>
    ),
  },
  {
    icon: Layers,
    title: 'Shared design tokens',
    body: (
      <>
        <C>@bilursag/solidui-tokens</C> feeds both packages: colors, the type scale, radii, control heights and motion.
      </>
    ),
    link: { href: '/docs/colors', label: 'Foundations' },
  },
  {
    icon: Palette,
    title: 'Themes from one color',
    body: (
      <>
        <C>createTheme</C> derives the brand’s states for light and dark and checks its text and background pairs
        against WCAG AA.
      </>
    ),
    link: { href: '/docs/theming', label: 'Theming guide' },
  },
  {
    icon: Wind,
    title: 'Tailwind and NativeWind',
    body: (
      <>
        Tokens are utilities like <C>bg-brand</C> and <C>text-ink-2</C>: Tailwind CSS v4 on the web, the NativeWind
        preset in React Native.
      </>
    ),
  },
  {
    icon: Scale,
    title: 'Open source',
    body: <>MIT licensed. Read the source, report an issue or fork it.</>,
    link: { href: site.github, label: 'Source on GitHub' },
  },
];

/**
 * The homepage's developer section: six things the packages do, as an
 * editorial list with hairlines rather than cards, next to the title. A server
 * component.
 */
export function DeveloperFeatures() {
  return (
    <Section aria-labelledby="developers-title" spacing="none" className="pb-20 sm:pb-24 lg:pb-28">
      <div className="grid gap-12 border-t border-mk-line pt-16 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:pt-24">
        <SectionHeader align="start" className="lg:sticky lg:top-24 lg:self-start">
          <Eyebrow>Developer experience</Eyebrow>
          <SectionTitle id="developers-title">Built for the way you develop.</SectionTitle>
          <SectionDescription>
            Typed APIs, accessible behavior and one set of tokens, styled with the tools you already use.
          </SectionDescription>
        </SectionHeader>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body, link }) => (
            <li key={title} className="flex flex-col gap-2 border-t border-mk-line py-6 first:border-t-0 first:pt-0 sm:py-7 sm:[&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+2)]:pt-0">
              <h3 className="flex items-center gap-2.5 text-[0.9375rem] font-medium leading-6 text-ink">
                <Icon aria-hidden className="size-4 shrink-0 text-ink-2" strokeWidth={1.75} />
                {title}
              </h3>
              <p className="text-mk-small text-ink-2">{body}</p>
              {link && (
                <Link
                  href={link.href}
                  className="group mt-1 inline-flex w-fit items-center gap-1 rounded-mk-sm text-mk-small font-medium text-ink underline-offset-4 hover:underline focus-visible:focus-ring"
                >
                  {link.label}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-(--sui-dur-fast) ease-mk group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
