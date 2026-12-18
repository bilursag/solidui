import * as React from 'react';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { cn } from './lib/cn.js';
import { Backdrop, Container, type BackdropProps } from './section.js';

export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * split (default): the text on the left and the visual on the right, stacked on narrow screens.
   * centered: the text centered, with the visual under it at full width.
   */
  layout?: 'split' | 'centered';
  /** The decoration behind it: a Backdrop pattern, or false for none. Default "dots". */
  backdrop?: BackdropProps['pattern'] | false;
}

/**
 * The first section of a landing page: an announcement, the title, a line,
 * the main actions and a picture of the product.
 *
 *   <Hero>
 *     <HeroContent>
 *       <Announcement tag="New" href="/blog/offline">Offline scanning</Announcement>
 *       <HeroTitle>Sell tickets. Fill your venue.</HeroTitle>
 *       <HeroDescription>…</HeroDescription>
 *       <HeroActions><Button size="lg">Get started</Button></HeroActions>
 *     </HeroContent>
 *     <HeroVisual><BrowserFrame>…</BrowserFrame></HeroVisual>
 *   </Hero>
 */
export const Hero = React.forwardRef<HTMLElement, HeroProps>(
  ({ layout = 'split', backdrop = 'dots', className, children, ...props }, ref) => (
    <section
      ref={ref}
      data-slot="hero"
      data-layout={layout}
      className={cn(
        'sui-marketing @container group/hero relative isolate overflow-x-clip font-marketing text-ink',
        'pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24',
        className,
      )}
      {...props}
    >
      {backdrop !== false && <Backdrop pattern={backdrop} />}
      <Container
        className={cn(
          'grid items-center gap-12 sm:gap-16',
          layout === 'split' ? 'lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 xl:gap-20' : 'justify-items-center',
        )}
      >
        {children}
      </Container>
    </section>
  ),
);
Hero.displayName = 'Hero';

/** The text column: announcement, title, description, actions, and anything under them. Rises in when the page loads. */
export const HeroContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="hero-content"
    className={cn(
      'flex min-w-0 animate-mk-rise flex-col items-start gap-5 motion-reduce:animate-none',
      '[&>[data-slot=announcement]]:mb-2 [&>[data-slot=hero-actions]]:mt-3',
      'group-data-[layout=centered]/hero:max-w-3xl group-data-[layout=centered]/hero:items-center group-data-[layout=centered]/hero:text-center',
      className,
    )}
    {...props}
  />
));
HeroContent.displayName = 'HeroContent';

export interface HeroTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Renders the child instead of the <h1>. */
  asChild?: boolean;
}

/** The page's <h1>: 36 px on phones up to 56 px, semibold and tightly set, balanced over its lines. */
export const HeroTitle = React.forwardRef<HTMLHeadingElement, HeroTitleProps>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'h1';
  return <Comp ref={ref} data-slot="hero-title" className={cn('text-balance font-marketing text-mk-h1', className)} {...props} />;
});
HeroTitle.displayName = 'HeroTitle';

/** What the product does, in a sentence or two, at most 576 px wide. */
export const HeroDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      data-slot="hero-description"
      className={cn('max-w-xl text-pretty font-marketing text-mk-lead text-ink-2', className)}
      {...props}
    />
  ),
);
HeroDescription.displayName = 'HeroDescription';

/** The main buttons, in a row that wraps (size="lg" Buttons fit best). */
export function HeroActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="hero-actions"
      className={cn('flex flex-wrap items-center gap-3 group-data-[layout=centered]/hero:justify-center', className)}
      {...props}
    />
  );
}

/** The picture beside the text (under it when centered): a BrowserFrame, a PhoneFrame, an image. */
export const HeroVisual = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="hero-visual"
    className={cn('relative w-full min-w-0 animate-mk-rise [animation-delay:90ms] motion-reduce:animate-none', className)}
    {...props}
  />
));
HeroVisual.displayName = 'HeroVisual';

export interface AnnouncementProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The word in the tinted tag at the start ("New", "Beta"). */
  tag?: React.ReactNode;
  /** Renders the child (a router <Link>) with the announcement's styles, the tag and the arrow. */
  asChild?: boolean;
}

/**
 * A compact link over a hero title that points to news: "New · Offline scanning →",
 * with a hairline border. The arrow moves a little on hover.
 */
export const Announcement = React.forwardRef<HTMLAnchorElement, AnnouncementProps>(
  ({ tag, asChild, className, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        data-slot="announcement"
        className={cn(
          'group/announce inline-flex max-w-full items-center gap-2 rounded-pill border border-mk-line bg-surface/70 py-1 pl-1 pr-3 font-marketing',
          'text-[0.8125rem] font-medium leading-5 text-ink-2 shadow-mk-xs transition-colors duration-(--sui-dur-fast) ease-mk',
          'hover:border-mk-line-strong hover:text-ink focus-visible:focus-ring',
          !tag && 'pl-3',
          className,
        )}
        {...props}
      >
        {tag && <span className="rounded-pill bg-brand-tint px-2 text-xs font-medium leading-5 text-brand-ink">{tag}</span>}
        <Slottable>{children}</Slottable>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3.5 shrink-0 text-ink-3 transition-transform duration-(--sui-dur-fast) ease-mk group-hover/announce:translate-x-0.5 group-hover/announce:text-ink"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </Comp>
    );
  },
);
Announcement.displayName = 'Announcement';
