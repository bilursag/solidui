import * as React from 'react';
import { cn } from './lib/cn.js';

const tones = {
  brand: 'bg-brand-gradient text-on-brand shadow-overlay',
  dark: 'dark bg-panel text-ink shadow-overlay',
  muted: 'bg-fill text-ink',
} as const;

export interface CtaBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** brand (default): the brand gradient with a dot pattern. dark: dark in both modes. muted: the gray fill. */
  tone?: keyof typeof tones;
}

/**
 * The last push of a page: a big rounded panel with a title, a line and the
 * actions, and optionally a picture beside them from 1024 px.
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
      'relative isolate grid items-center gap-12 overflow-hidden rounded-panel px-8 py-16 font-rounded sm:px-16 sm:py-20 lg:grid-cols-[1.3fr_1fr]',
      tones[tone],
      className,
    )}
    {...props}
  >
    {tone !== 'muted' && (
      <>
        <div
          aria-hidden
          className={cn(
            'absolute inset-0 -z-10 bg-size-[20px_20px] mask-[linear-gradient(120deg,black,transparent_70%)]',
            tone === 'brand'
              ? 'bg-[radial-gradient(rgb(255_255_255/0.18)_1px,transparent_1px)]'
              : 'bg-[radial-gradient(var(--sui-line)_1px,transparent_1px)]',
          )}
        />
        <div
          aria-hidden
          className={cn(
            'absolute -bottom-32 -right-20 -z-10 size-96 rounded-pill blur-3xl',
            tone === 'brand' ? 'bg-white/15' : 'bg-brand-gradient opacity-40',
          )}
        />
      </>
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
    className={cn('flex flex-col items-start gap-6 lg:only:col-span-2 lg:only:max-w-2xl', className)}
    {...props}
  />
));
CtaBannerContent.displayName = 'CtaBannerContent';

/** A picture beside the text; hidden below 1024 px, where it would push the actions down. */
export const CtaBannerVisual = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} aria-hidden data-slot="cta-banner-visual" className={cn('relative hidden lg:block', className)} {...props} />
));
CtaBannerVisual.displayName = 'CtaBannerVisual';
