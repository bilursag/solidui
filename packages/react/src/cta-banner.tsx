import * as React from 'react';
import { cn } from './lib/cn.js';

const tones = {
  brand: 'border-transparent bg-brand text-on-brand',
  dark: 'dark border-mk-line bg-canvas text-ink',
  muted: 'border-mk-line bg-panel text-ink',
} as const;

export interface CtaBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** brand (default): the brand color. dark: dark in both modes. muted: a step darker than the page. A faint grid fades in on the right of the first two. */
  tone?: keyof typeof tones;
}

/**
 * The last push of a page: a panel with a title, a line and the actions, and
 * optionally a picture beside them from 1024 px.
 * Use SectionTitle and SectionDescription for the text; with tone="brand",
 * Buttons with variant="surface" read best.
 *
 *   <CtaBanner>
 *     <CtaBannerContent>
 *       <SectionTitle>Your next event starts here</SectionTitle>
 *       <SectionDescription>Create your account and start selling today.</SectionDescription>
 *       <HeroActions><Button variant="surface" size="lg">Get started</Button></HeroActions>
 *     </CtaBannerContent>
 *     <CtaBannerVisual><PhoneFrame>…</PhoneFrame></CtaBannerVisual>
 *   </CtaBanner>
 */
export const CtaBanner = React.forwardRef<HTMLDivElement, CtaBannerProps>(({ tone = 'brand', className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="cta-banner"
    data-tone={tone === 'brand' ? 'brand' : undefined}
    className={cn(
      'sui-marketing @container relative isolate grid items-center gap-10 overflow-hidden rounded-mk-xl border px-6 py-12 font-marketing',
      'sm:px-12 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:px-16',
      tones[tone],
      className,
    )}
    {...props}
  >
    {tone !== 'muted' && (
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 bg-size-[48px_48px] bg-position-[right_top] mask-[linear-gradient(to_left,black,transparent_65%)]',
          tone === 'brand'
            ? 'bg-[linear-gradient(color-mix(in_oklab,var(--sui-on-brand)_12%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--sui-on-brand)_12%,transparent)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(color-mix(in_oklab,var(--sui-ink)_8%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--sui-ink)_8%,transparent)_1px,transparent_1px)]',
        )}
      />
    )}
    {children}
  </div>
));
CtaBanner.displayName = 'CtaBanner';

/** The text and the actions. Without a CtaBannerVisual it takes the whole width. */
export const CtaBannerContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="cta-banner-content"
    className={cn('flex flex-col items-start gap-4 [&>[data-slot=hero-actions]]:mt-4 lg:only:col-span-2 lg:only:max-w-2xl', className)}
    {...props}
  />
));
CtaBannerContent.displayName = 'CtaBannerContent';

/** A picture beside the text; hidden below 1024 px, where it would push the actions down. */
export const CtaBannerVisual = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} aria-hidden data-slot="cta-banner-visual" className={cn('relative hidden lg:block', className)} {...props} />
));
CtaBannerVisual.displayName = 'CtaBannerVisual';
