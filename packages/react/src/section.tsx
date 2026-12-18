import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from './lib/cn.js';

/*
 * The frame of a marketing page: a Section (a band of the page with a tone and
 * room above and below), the Container that centers its content, and the
 * SectionHeader on top of most sections (an eyebrow, a big title, a line).
 */

const widths = {
  narrow: 'max-w-3xl',
  default: 'max-w-7xl',
  wide: 'max-w-[90rem]',
} as const;

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** narrow: 768 px, for text. default: 1280 px. wide: 1440 px. */
  width?: keyof typeof widths;
}

/** Centers the content at most `width` wide, with room on the sides that grows with the screen. */
export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(({ width = 'default', className, ...props }, ref) => (
  <div ref={ref} data-slot="container" className={cn('mx-auto w-full px-5 sm:px-8', widths[width], className)} {...props} />
));
Container.displayName = 'Container';

const tones = {
  canvas: 'bg-canvas text-ink',
  panel: 'bg-panel text-ink',
  brand: 'bg-brand-gradient text-on-brand',
  // Always dark, whatever the page's scheme: .dark redefines the tokens inside,
  // so every component in it takes its dark colors.
  dark: 'dark bg-canvas text-ink',
} as const;

const spacings = {
  none: '',
  sm: 'py-12 sm:py-16',
  md: 'py-20 sm:py-28',
  lg: 'py-24 sm:py-36',
} as const;

export type SectionTone = keyof typeof tones;

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * canvas (default): the page color. panel: a step darker, to tell two sections apart.
   * brand: the brand gradient with on-brand text. dark: dark in light and dark mode alike.
   */
  tone?: SectionTone;
  /** Room above and below: sm 48–64 px, md (default) 80–112 px, lg 96–144 px, or none. */
  spacing?: keyof typeof spacings;
  /** The Container's width; false leaves the content full width. */
  width?: ContainerProps['width'] | false;
  asChild?: boolean;
}

/**
 * A band of a marketing page. Its content sits in a Container; anchors to its
 * id stop below a sticky navbar.
 *
 *   <Section id="features" tone="panel">
 *     <SectionHeader>…</SectionHeader>
 *     <FeatureList>…</FeatureList>
 *   </Section>
 */
export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ tone = 'canvas', spacing = 'md', width = 'default', asChild, className, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'section';
    return (
      <Comp
        ref={ref}
        data-slot="section"
        data-tone={tone}
        className={cn('relative isolate scroll-mt-20 font-rounded', tones[tone], spacings[spacing], className)}
        {...props}
      >
        {width === false ? children : <Container width={width}>{children}</Container>}
      </Comp>
    );
  },
);
Section.displayName = 'Section';

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** center (default) or start: lined up with the content's left edge. */
  align?: 'center' | 'start';
}

/** The eyebrow, the title and the description over a section, at most 672 px wide. */
export const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(({ align = 'center', className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="section-header"
    data-align={align}
    className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center', className)}
    {...props}
  />
));
SectionHeader.displayName = 'SectionHeader';

/** A short label over a title, after a dot in the brand gradient. */
export const Eyebrow = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(({ className, children, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="eyebrow"
    className={cn(
      'inline-flex items-center gap-2 font-rounded text-label font-semibold text-brand-ink tone-brand:text-on-brand',
      className,
    )}
    {...props}
  >
    <span aria-hidden className="size-1.5 shrink-0 rounded-pill bg-brand-gradient tone-brand:bg-on-brand" />
    {children}
  </span>
));
Eyebrow.displayName = 'Eyebrow';

export interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Renders the child instead of the <h2> (an <h1> for the first section, for instance). */
  asChild?: boolean;
}

/** The section's title: an <h2> in the heading font, 30 px on phones and 44 px from 640 px. */
export const SectionTitle = React.forwardRef<HTMLHeadingElement, SectionTitleProps>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'h2';
  return (
    <Comp
      ref={ref}
      data-slot="section-title"
      className={cn('text-balance font-heading text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]', className)}
      {...props}
    />
  );
});
SectionTitle.displayName = 'SectionTitle';

/** A line or two under the title, larger than body text. */
export const SectionDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      data-slot="section-description"
      className={cn('text-pretty text-lg font-medium leading-relaxed text-ink-2 tone-brand:text-on-brand/85', className)}
      {...props}
    />
  ),
);
SectionDescription.displayName = 'SectionDescription';

/** Text painted with the brand gradient, for a few words of a title. On a brand surface it takes the on-brand color instead. */
export const GradientText = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="gradient-text"
    className={cn('bg-brand-gradient box-decoration-clone bg-clip-text text-transparent tone-brand:bg-none tone-brand:text-on-brand', className)}
    {...props}
  />
));
GradientText.displayName = 'GradientText';

export interface BackdropProps extends React.HTMLAttributes<HTMLDivElement> {
  /** dots (default) or grid: a pattern that fades out from the top. none: only the glow. */
  pattern?: 'dots' | 'grid' | 'none';
  /** The soft brand-colored light at the top. On by default. */
  glow?: boolean;
}

/**
 * Decoration behind a hero or a section: a soft glow in the brand gradient and a
 * pattern that fades out. It fills its parent, which needs `relative isolate`
 * (Section and Hero have both). Hidden from screen readers.
 */
export const Backdrop = React.forwardRef<HTMLDivElement, BackdropProps>(({ pattern = 'dots', glow = true, className, ...props }, ref) => (
  <div
    ref={ref}
    aria-hidden
    data-slot="backdrop"
    className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
    {...props}
  >
    {pattern === 'dots' && (
      <div className="absolute inset-0 bg-[radial-gradient(var(--sui-line)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
    )}
    {pattern === 'grid' && (
      <div className="absolute inset-0 bg-[linear-gradient(var(--sui-line)_1px,transparent_1px),linear-gradient(90deg,var(--sui-line)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
    )}
    {glow && (
      <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] max-w-[160%] -translate-x-1/2 rounded-pill bg-brand-gradient opacity-20 blur-[120px]" />
    )}
  </div>
));
Backdrop.displayName = 'Backdrop';
