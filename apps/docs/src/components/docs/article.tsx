import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cx } from '@/lib/cx';
import { findDocsPage, groupId } from '@/lib/docs-nav';
import { slugify } from '@/lib/slugify';
import { EQUIVALENT_ATTRIBUTE } from '@/lib/platform';
import { PlatformBootScript, PlatformHashScript } from './platform-boot';
import { PlatformSync } from './platform';
import { TableOfContents } from './toc';

/*
 * The documentation layout (M1.7.1): breadcrumb, title, description, the page's
 * sections, previous and next, and "On this page" beside it from 1280 px.
 * Server components; the index and the platform sync are the client parts.
 */

/** The content column's width for running text; previews, code and tables use the whole column. */
export const PROSE = 'max-w-[46rem]';

export function DocsArticle({
  slug, title, description, meta, platforms = false, children,
}: {
  /** The page in docs-nav: breadcrumb, previous and next. */
  slug: string;
  title?: string;
  description: React.ReactNode;
  /** A row under the description: platform selector, source links. */
  meta?: React.ReactNode;
  /** The page has React and React Native versions (data-platform-only content). */
  platforms?: boolean;
  children: React.ReactNode;
}) {
  const found = findDocsPage(slug);
  if (!found) throw new Error(`No docs page "${slug}" in docs-nav`);
  const { page, group, prev, next } = found;
  return (
    <div className="sui-docs grid gap-12 pb-16 pt-8 text-ink lg:pt-10 xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-12">
      {platforms && <PlatformBootScript />}
      <article aria-labelledby="page-title" className="min-w-0">
        <header className="flex flex-col gap-3 border-b border-mk-line pb-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-doc-small text-ink-2">
              <li>
                <Link href={`/docs#${groupId(group)}`} className="rounded-mk-sm transition-colors hover:text-ink focus-visible:focus-ring">
                  {group}
                </Link>
              </li>
              <li aria-hidden className="text-ink-2">/</li>
              <li aria-current="page" className="text-ink">{page.label}</li>
            </ol>
          </nav>
          <h1 id="page-title" className="text-doc-h1 text-ink">{title ?? page.label}</h1>
          <div className={cx('text-doc-lead text-ink-2', PROSE)}>{description}</div>
          {meta && <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">{meta}</div>}
        </header>
        <div className="flex flex-col">{children}</div>
        {platforms && <PlatformHashScript />}
        {(prev || next) && <DocsPager prev={prev} next={next} />}
      </article>
      <aside className="hidden xl:block">
        <TableOfContents className="sticky top-[calc(var(--site-header-h)+2.5rem)] max-h-[calc(100dvh-var(--site-header-h)-4rem)] overflow-y-auto overscroll-contain pb-4 [scrollbar-width:thin]" />
      </aside>
      {platforms && <PlatformSync />}
    </div>
  );
}

type SectionProps = {
  title: string;
  /** The anchor; the title's slug by default. */
  id?: string;
  /** Inside one platform's content: the anchor of the same section in the other platform's content (see EQUIVALENT_ATTRIBUTE). */
  equivalent?: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** The attribute that names an anchor's counterpart on the other platform, when it has one. */
export const equivalentAttr = (equivalent?: string) => (equivalent ? { [EQUIVALENT_ATTRIBUTE]: equivalent } : {});

/**
 * A top-level section: an h2 that the index lists, with a hairline above. The
 * heading can receive focus (the index moves it there) and links to itself.
 */
export function ArticleSection({
  title, id, equivalent, description, children, className,
}: SectionProps) {
  const anchor = id ?? slugify(title);
  return (
    <section className={cx('flex flex-col gap-5 border-b border-mk-line py-10 last:border-b-0', className)}>
      <div className="flex flex-col gap-2">
        <h2 id={anchor} {...equivalentAttr(equivalent)} data-toc={title} tabIndex={-1} className="group text-doc-h2 text-ink outline-none">
          <HeadingLink anchor={anchor}>{title}</HeadingLink>
        </h2>
        {description && <div className={cx('text-doc-body text-ink-2', PROSE)}>{description}</div>}
      </div>
      {children}
    </section>
  );
}

/** A subsection: an h3, indented in the index. */
export function ArticleSubsection({
  title, id, equivalent, description, children, className,
}: SectionProps) {
  const anchor = id ?? slugify(title);
  return (
    <section className={cx('flex flex-col gap-3 pt-6 first:pt-1', className)}>
      <div className="flex flex-col gap-1">
        <h3 id={anchor} {...equivalentAttr(equivalent)} data-toc={title} tabIndex={-1} className="group text-doc-h3 text-ink outline-none">
          <HeadingLink anchor={anchor}>{title}</HeadingLink>
        </h3>
        {description && <div className={cx('text-doc-body text-ink-2', PROSE)}>{description}</div>}
      </div>
      {children}
    </section>
  );
}

/** The heading's text links to its own anchor (to share it); a # shows on hover and focus. */
function HeadingLink({ anchor, children }: { anchor: string; children: React.ReactNode }) {
  return (
    <a href={`#${anchor}`} className="relative rounded-mk-sm focus-visible:focus-ring">
      {children}
      <span aria-hidden className="ml-2 font-normal text-ink-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        #
      </span>
    </a>
  );
}

/** Running text at the docs body size, held to a readable measure. */
export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx('flex flex-col gap-3 text-doc-body text-ink-2 [&_strong]:font-medium [&_strong]:text-ink', PROSE, className)}>{children}</div>;
}

/** Inline code in running text. */
export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-[4px] border border-mk-line bg-panel px-1 py-px font-doc-mono text-[0.8125em] text-ink">{children}</code>
  );
}

/** Previous and next pages, at the end of the content. */
export function DocsPager({ prev, next }: { prev?: { slug: string; label: string }; next?: { slug: string; label: string } }) {
  return (
    <nav aria-label="Previous and next" className="mt-4 grid gap-3 border-t border-mk-line pt-8 sm:grid-cols-2">
      {prev ? <PagerLink href={`/docs/${prev.slug}`} direction="Previous" label={prev.label} /> : <span className="hidden sm:block" />}
      {next && <PagerLink href={`/docs/${next.slug}`} direction="Next" label={next.label} />}
    </nav>
  );
}

function PagerLink({ href, direction, label }: { href: string; direction: 'Previous' | 'Next'; label: string }) {
  const isNext = direction === 'Next';
  return (
    <Link
      href={href}
      rel={isNext ? 'next' : 'prev'}
      className={cx(
        'group flex flex-col gap-1 rounded-mk-md border border-mk-line px-4 py-3 font-marketing transition-colors hover:border-mk-line-strong hover:bg-mk-subtle focus-visible:focus-ring',
        isNext && 'sm:items-end sm:text-right',
      )}
    >
      <span className="flex items-center gap-1 text-doc-caption text-ink-2">
        {!isNext && <ArrowLeft className="size-3.5" aria-hidden />}
        {direction}
        {isNext && <ArrowRight className="size-3.5" aria-hidden />}
      </span>
      <span className="text-doc-small font-medium text-ink">{label}</span>
    </Link>
  );
}
