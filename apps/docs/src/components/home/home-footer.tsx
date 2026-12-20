import Link from 'next/link';
import { Footer, FooterBottom, FooterBrand, FooterColumn, FooterColumns, FooterLink } from '@bilursag/solidui-react';
import { site } from '@/lib/site';
import { Logo } from '../site-header';

type FooterItem = { href: string; label: string };

// Every link goes to a page that exists: docs pages and their group anchors, and the repository's own pages.
const groups: { title: string; items: FooterItem[] }[] = [
  {
    title: 'Product',
    items: [
      { href: '/docs#group-Components', label: 'Components' },
      { href: '/docs/marketing', label: 'Marketing' },
      { href: '/theme', label: 'Theme Builder' },
      { href: '/docs#group-Patterns', label: 'Examples' },
    ],
  },
  {
    title: 'Developers',
    items: [
      { href: '/docs', label: 'Documentation' },
      { href: '/docs/install', label: 'Installation' },
      { href: '/docs/theming', label: 'Theming' },
      { href: '/docs#group-Foundations', label: 'Foundations' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { href: site.github, label: 'GitHub' },
      { href: `${site.github}/blob/main/packages/react/CHANGELOG.md`, label: 'Changelog' },
      { href: `${site.github}/issues`, label: 'Issues' },
      { href: site.npm, label: 'npm' },
    ],
  },
];

/**
 * The homepage's footer, in place of the site footer on "/" (SiteFooter steps
 * aside there): the logo and a line, three columns of links, and the license,
 * the author and the credits the site footer carries. Built from the library's
 * Marketing Footer. A server component.
 */
export function HomeFooter() {
  return (
    <Footer>
      <FooterBrand>
        <Link href="/" aria-label={`${site.name} home`} className="rounded-mk-sm p-1 -m-1 focus-visible:focus-ring">
          <Logo className="h-6.5" />
        </Link>
        <p>One design system for React and React Native: components, shared tokens and themes checked for contrast.</p>
      </FooterBrand>
      <FooterColumns className="sm:grid-cols-3">
        {groups.map((g) => (
          <FooterColumn key={g.title} title={g.title}>
            {g.items.map((item) => (
              <FooterLink key={item.href} asChild>
                <Link href={item.href}>{item.label}</Link>
              </FooterLink>
            ))}
          </FooterColumn>
        ))}
      </FooterColumns>
      <FooterBottom className="sm:items-start">
        <p className="shrink-0">
          <a href={`${site.github}/blob/main/LICENSE`} className="rounded-mk-sm hover:text-ink focus-visible:focus-ring">
            MIT License
          </a>
          <span aria-hidden> · </span>
          Made by{' '}
          <a href={site.author.url} className="rounded-mk-sm hover:text-ink focus-visible:focus-ring">
            {site.author.name}
          </a>
        </p>
        <p className="max-w-xl sm:text-right">
          Visual language and spring curve from{' '}
          <a
            href="https://github.com/dominikmartn/plush-ui"
            className="rounded-mk-sm text-ink underline decoration-mk-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-visible:focus-ring"
          >
            Plush UI
          </a>{' '}
          by Dominik Martin. Open Runde, Montserrat and Geist under the SIL Open Font License.
        </p>
      </FooterBottom>
    </Footer>
  );
}
