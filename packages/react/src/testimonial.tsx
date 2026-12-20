import * as React from 'react';
import { cn } from './lib/cn.js';
import { Avatar } from './avatar.js';

export interface TestimonialProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * default: a white card with a hairline border. featured: the brand color and
   * a larger quote, for the one testimonial that leads.
   */
  variant?: 'default' | 'featured';
}

/**
 * What a customer said, in a card: an optional Rating, the quote, the author,
 * and with variant="featured" a TestimonialMetric with the result they got.
 * A <figure>, with the quote as a <blockquote> and the author as its caption.
 *
 *   <Testimonial>
 *     <Rating value={5} size="sm" />
 *     <TestimonialQuote>We sold half the venue on the first day.</TestimonialQuote>
 *     <TestimonialAuthor name="Matías Contreras" subtitle="Club Satélite" src="/matias.jpg" />
 *   </Testimonial>
 */
export const Testimonial = React.forwardRef<HTMLElement, TestimonialProps>(
  ({ variant = 'default', className, children, ...props }, ref) => (
    <figure
      ref={ref}
      data-slot="testimonial"
      data-variant={variant}
      // A featured one is a brand surface: the parts read data-tone to switch to on-brand colors.
      data-tone={variant === 'featured' ? 'brand' : 'surface'}
      className={cn(
        'sui-marketing group/testimonial relative isolate flex min-w-0 flex-col gap-6 overflow-hidden rounded-mk-xl border p-6 font-marketing sm:p-7',
        variant === 'default' ? 'border-mk-line bg-surface text-ink' : 'gap-8 border-transparent bg-brand text-on-brand sm:p-9',
        className,
      )}
      {...props}
    >
      {children}
    </figure>
  ),
);
Testimonial.displayName = 'Testimonial';

/** The quote. Curly quotation marks are added around it. */
export const TestimonialQuote = React.forwardRef<HTMLQuoteElement, React.BlockquoteHTMLAttributes<HTMLQuoteElement>>(
  ({ className, children, ...props }, ref) => (
    <blockquote
      ref={ref}
      data-slot="testimonial-quote"
      className={cn(
        'text-pretty text-mk-body text-ink tone-brand:text-on-brand',
        'group-data-[variant=featured]/testimonial:text-[clamp(1.25rem,1.1rem+0.5cqi,1.5rem)] group-data-[variant=featured]/testimonial:font-[450] group-data-[variant=featured]/testimonial:leading-[1.4] group-data-[variant=featured]/testimonial:tracking-[-0.02em]',
        className,
      )}
      {...props}
    >
      “{children}”
    </blockquote>
  ),
);
TestimonialQuote.displayName = 'TestimonialQuote';

export interface TestimonialMetricProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  value: React.ReactNode;
  label: React.ReactNode;
}

/** A result the customer got, as a large number with a line ("−85 % time in line"). */
export const TestimonialMetric = React.forwardRef<HTMLDivElement, TestimonialMetricProps>(({ value, label, className, ...props }, ref) => (
  <div ref={ref} data-slot="testimonial-metric" className={cn('flex flex-col', className)} {...props}>
    <span className="text-[2.75rem] font-[560] leading-none tracking-[-0.045em] tabular-nums">{value}</span>
    <span className="mt-2 text-mk-small text-ink-2 tone-brand:text-on-brand">{label}</span>
  </div>
));
TestimonialMetric.displayName = 'TestimonialMetric';

export interface TestimonialAuthorProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  name: string;
  /** Their role and company, under the name. */
  subtitle?: React.ReactNode;
  /** Their photo; their initials when it's missing or doesn't load. */
  src?: string;
}

/** Who said it: an avatar, the name and a subtitle, at the bottom of the card. */
export const TestimonialAuthor = React.forwardRef<HTMLElement, TestimonialAuthorProps>(({ name, subtitle, src, className, ...props }, ref) => (
  <figcaption ref={ref} data-slot="testimonial-author" className={cn('mt-auto flex items-center gap-3 pt-2', className)} {...props}>
    <Avatar
      name={name}
      src={src}
      alt=""
      size="sm"
      className="group-data-[variant=featured]/testimonial:size-10 group-data-[variant=featured]/testimonial:bg-on-brand group-data-[variant=featured]/testimonial:text-brand"
    />
    <span className="flex min-w-0 flex-col">
      <span className="text-mk-small font-medium text-ink tone-brand:text-on-brand">{name}</span>
      {subtitle && <span className="text-mk-small text-ink-2 tone-brand:text-on-brand">{subtitle}</span>}
    </span>
  </figcaption>
));
TestimonialAuthor.displayName = 'TestimonialAuthor';
