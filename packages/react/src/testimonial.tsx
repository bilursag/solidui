import * as React from 'react';
import { cn } from './lib/cn.js';
import { Avatar } from './avatar.js';

export interface TestimonialProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * default: a white card. featured: the brand gradient, a larger quote and a
   * big quotation mark behind, for the one testimonial that leads.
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
        'group/testimonial relative isolate flex min-w-0 flex-col gap-6 overflow-hidden rounded-card p-7 font-rounded',
        variant === 'default' ? 'bg-surface text-ink shadow-soft' : 'gap-8 bg-brand-gradient text-on-brand shadow-raised sm:p-10',
        className,
      )}
      {...props}
    >
      {variant === 'featured' && (
        <svg aria-hidden viewBox="0 0 24 24" className="absolute -right-4 -top-6 -z-10 size-40 fill-on-brand/10">
          <path d="M4.6 17.7C3.5 16.6 3 15.3 3 13.7c0-2.9 2-5.4 5-6.7l.6 1C6.4 9.2 5.4 10.8 5.3 12h.4c1.9 0 3.3 1.4 3.3 3.2S7.5 18.6 5.7 18.6c-.4 0-.8-.3-1.1-.9zm10 0c-1.1-1.1-1.6-2.4-1.6-4 0-2.9 2-5.4 5-6.7l.6 1c-2.2 1.2-3.2 2.8-3.3 4h.4c1.9 0 3.3 1.4 3.3 3.2s-1.5 3.4-3.3 3.4c-.4 0-.8-.3-1.1-.9z" />
        </svg>
      )}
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
        'text-pretty font-medium leading-relaxed',
        'group-data-[variant=featured]/testimonial:text-balance group-data-[variant=featured]/testimonial:font-heading group-data-[variant=featured]/testimonial:text-2xl group-data-[variant=featured]/testimonial:font-bold group-data-[variant=featured]/testimonial:leading-snug group-data-[variant=featured]/testimonial:tracking-tight',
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

/** A result the customer got, as a big number with a line ("−85 % time in line"). */
export const TestimonialMetric = React.forwardRef<HTMLDivElement, TestimonialMetricProps>(({ value, label, className, ...props }, ref) => (
  <div ref={ref} data-slot="testimonial-metric" className={cn('flex flex-col', className)} {...props}>
    <span className="font-heading text-5xl font-extrabold tracking-tight">{value}</span>
    <span className="text-body-sm font-medium text-ink-2 tone-brand:text-on-brand/80">{label}</span>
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
  <figcaption ref={ref} data-slot="testimonial-author" className={cn('mt-auto flex items-center gap-3', className)} {...props}>
    <Avatar
      name={name}
      src={src}
      alt=""
      size="sm"
      className="group-data-[variant=featured]/testimonial:size-10 group-data-[variant=featured]/testimonial:bg-on-brand/15 group-data-[variant=featured]/testimonial:text-on-brand"
    />
    <span className="flex min-w-0 flex-col">
      <span className="text-label font-semibold group-data-[variant=featured]/testimonial:text-body">{name}</span>
      {subtitle && <span className="text-caption font-medium text-ink-2 tone-brand:text-on-brand/75">{subtitle}</span>}
    </span>
  </figcaption>
));
TestimonialAuthor.displayName = 'TestimonialAuthor';
