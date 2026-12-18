import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from './lib/cn.js';
import { Container } from './section.js';

/**
 * The bottom of a site: the brand with a line (and a newsletter form, say) on
 * the left, columns of links on the right, and a bottom row for the copyright
 * and the legal links. Columns stack on phones.
 *
 *   <Footer>
 *     <FooterBrand>
 *       <Logo />
 *       <p>Sell tickets and run the door from one place.</p>
 *     </FooterBrand>
 *     <FooterColumns>
 *       <FooterColumn title="Product">
 *         <FooterLink href="/pricing">Pricing</FooterLink>
 *       </FooterColumn>
 *     </FooterColumns>
 *     <FooterBottom>© 2026 Acme</FooterBottom>
 *   </Footer>
 */
export const Footer = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(({ className, children, ...props }, ref) => (
  <footer ref={ref} data-slot="footer" className={cn('bg-panel font-rounded text-ink', className)} {...props}>
    <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">{children}</Container>
  </footer>
));
Footer.displayName = 'Footer';

/** The left column: the logo, a line about the product, and anything else (a newsletter form, social links). */
export const FooterBrand = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="footer-brand"
    className={cn('flex max-w-sm flex-col items-start gap-5 [&>p]:text-body-sm [&>p]:font-medium [&>p]:leading-relaxed [&>p]:text-ink-2', className)}
    {...props}
  />
));
FooterBrand.displayName = 'FooterBrand';

/** The columns of links: two on phones, up to four side by side from 640 px. */
export const FooterColumns = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} data-slot="footer-columns" className={cn('grid grid-cols-2 gap-8 sm:grid-cols-4', className)} {...props} />
));
FooterColumns.displayName = 'FooterColumns';

export interface FooterColumnProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title: React.ReactNode;
}

/** A titled list of links. A <nav> named by its title, so screen readers can jump to it. */
export const FooterColumn = React.forwardRef<HTMLElement, FooterColumnProps>(({ title, className, children, ...props }, ref) => {
  const id = React.useId();
  return (
    <nav ref={ref} aria-labelledby={id} data-slot="footer-column" className={cn('flex flex-col gap-4', className)} {...props}>
      <span id={id} className="text-label font-bold">{title}</span>
      <ul className="flex flex-col gap-3">
        {React.Children.map(children, (child) => (child == null || child === false ? null : <li>{child}</li>))}
      </ul>
    </nav>
  );
});
FooterColumn.displayName = 'FooterColumn';

export interface FooterLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Renders the child (a router <Link>) with the link's styles. */
  asChild?: boolean;
}

export const FooterLink = React.forwardRef<HTMLAnchorElement, FooterLinkProps>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'a';
  return (
    <Comp
      ref={ref}
      data-slot="footer-link"
      className={cn(
        'rounded-check text-body-sm font-medium text-ink-2 transition-colors duration-(--sui-dur-fast) hover:text-ink focus-visible:focus-ring',
        className,
      )}
      {...props}
    />
  );
});
FooterLink.displayName = 'FooterLink';

/** The last row, across the whole footer above a hairline: the copyright on one end, legal or social links on the other. */
export const FooterBottom = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="footer-bottom"
    className={cn(
      'col-span-full flex flex-col gap-4 border-t border-line pt-8 text-caption font-medium text-ink-3 sm:flex-row sm:items-center sm:justify-between',
      className,
    )}
    {...props}
  />
));
FooterBottom.displayName = 'FooterBottom';
