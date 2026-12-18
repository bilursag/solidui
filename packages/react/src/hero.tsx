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
 * The first section of a landing page: an announcement, a big title, a line,
 * the main actions and a picture of the product.
 *
 *   <Hero>
 *     <HeroContent>
 *       <Announcement tag="New" href="/blog/offline">Offline scanning</Announcement>
 *       <HeroTitle>Sell tickets. <GradientText>Fill your venue.</GradientText></HeroTitle>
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
      className={cn('group/hero relative isolate overflow-x-clip pb-20 pt-12 font-rounded text-ink sm:pb-28 sm:pt-20', className)}
      {...props}
    >
      {backdrop !== false && <Backdrop pattern={backdrop} />}
      <Container
        className={cn(
          'grid items-center gap-16',
          layout === 'split' ? 'lg:grid-cols-[1fr_1.1fr] lg:gap-12' : 'justify-items-center',
        )}
      >
        {children}
      </Container>
    </section>
  ),
);
Hero.displayName = 'Hero';

/** The text column: announcement, title, description, actions, and anything under them. */
export const HeroContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="hero-content"
    className={cn(
      'flex min-w-0 animate-sui-fade-in flex-col items-start gap-7',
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

/** The page's <h1>: heading font, extra bold, 44 px on phones up to 68 px on a desktop. */
export const HeroTitle = React.forwardRef<HTMLHeadingElement, HeroTitleProps>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'h1';
  return (
    <Comp
      ref={ref}
      data-slot="hero-title"
      className={cn(
        'text-balance font-heading text-[2.75rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.25rem]',
        className,
      )}
      {...props}
    />
  );
});
HeroTitle.displayName = 'HeroTitle';

/** What the product does, in a sentence or two, at most 576 px wide. */
export const HeroDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      data-slot="hero-description"
      className={cn('max-w-xl text-pretty text-lg font-medium leading-relaxed text-ink-2 sm:text-xl', className)}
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
  <div ref={ref} data-slot="hero-visual" className={cn('relative w-full min-w-0', className)} {...props} />
));
HeroVisual.displayName = 'HeroVisual';

export interface AnnouncementProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The word in the colored pill at the start ("New", "Beta"). */
  tag?: React.ReactNode;
  /** Renders the child (a router <Link>) with the announcement's styles, the tag and the arrow. */
  asChild?: boolean;
}

/**
 * A pill link over a hero title that points to news: "New · Offline scanning →".
 * The arrow moves a little on hover.
 */
export const Announcement = React.forwardRef<HTMLAnchorElement, AnnouncementProps>(
  ({ tag, asChild, className, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        data-slot="announcement"
        className={cn(
          'group/announce inline-flex max-w-full items-center gap-2 rounded-pill bg-surface py-1 pl-1 pr-3 font-rounded',
          'text-label font-semibold text-ink-2 shadow-soft transition-shadow duration-(--sui-dur-fast) hover:shadow-raised focus-visible:focus-ring',
          !tag && 'pl-3',
          className,
        )}
        {...props}
      >
        {tag && <span className="rounded-pill bg-brand-gradient px-2.5 py-0.5 text-caption font-bold text-on-brand">{tag}</span>}
        <Slottable>{children}</Slottable>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3.5 shrink-0 transition-transform duration-(--sui-dur-fast) group-hover/announce:translate-x-0.5"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </Comp>
    );
  },
);
Announcement.displayName = 'Announcement';
