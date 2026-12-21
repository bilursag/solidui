'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { cx } from '@/lib/cx';
import { Highlighted, type CodeLang } from './highlight';

/**
 * True while `ref`'s content is wider than the element, so it scrolls sideways.
 * A scrolling region must be reachable with the keyboard (WCAG 2.1.1): the
 * caller makes it focusable only then, so blocks that fit add no tab stop.
 */
export function useOverflowX<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [overflow, setOverflow] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const measure = () => setOverflow(el.scrollWidth > el.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    measure();
    return () => observer.disconnect();
  }, [ref]);
  return overflow;
}

/** The copy button of a code block: an icon and "Copy", "Copied" once done, announced politely. */
export function CopyButton({ text, label = 'Copy code', className }: { text: string | (() => string); label?: string; className?: string }) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  // The text is read at click time, so a block whose code changes copies what it shows now.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(typeof text === 'function' ? text() : text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // No clipboard permission: the code stays visible to copy by hand.
    }
  };
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : label}
        className={cx(
          'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-mk-sm px-2 font-marketing text-doc-caption font-medium text-ink-2 transition-colors',
          'hover:bg-fill hover:text-ink focus-visible:focus-ring [&_svg]:size-3.5',
          className,
        )}
      >
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
        <span aria-hidden>{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span role="status" className="sr-only">{copied ? 'Copied to the clipboard' : ''}</span>
    </>
  );
}

/** The scrolling <pre> of a code block, focusable only while it scrolls. */
export function CodePre({ code, lang, label, className }: { code: string; lang?: CodeLang; label: string; className?: string }) {
  const ref = React.useRef<HTMLPreElement>(null);
  const scrolls = useOverflowX(ref);
  return (
    <pre
      ref={ref}
      tabIndex={scrolls ? 0 : undefined}
      role={scrolls ? 'region' : undefined}
      aria-label={scrolls ? `${label}, scrollable` : undefined}
      className={cx(
        'overflow-x-auto px-4 py-3.5 font-doc-mono text-doc-code text-ink [scrollbar-width:thin]',
        'outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus',
        className,
      )}
    >
      {/* The class again: Tailwind's base styles give <code> its own monospace, so it would not inherit the <pre>'s. */}
      <code className="block w-max min-w-full whitespace-pre font-doc-mono">
        <Highlighted code={code} lang={lang} />
      </code>
    </pre>
  );
}

/**
 * A code block: a header with the file name (or what the code is) and a copy
 * button, then the code. Hairline, 8 px, no shadow. Copies exactly what it shows.
 */
export function CodeFrame({
  code, title, lang = 'tsx', className,
}: { code: string; title?: string; lang?: CodeLang; className?: string }) {
  const text = code.replace(/^\s*\n/, '').trimEnd();
  return (
    <figure className={cx('min-w-0 overflow-hidden rounded-mk-md border border-mk-line bg-panel', className)}>
      <figcaption className="flex h-9 items-center justify-between gap-3 border-b border-mk-line pl-4 pr-1">
        <span className="truncate font-doc-mono text-doc-caption text-ink-2">{title ?? 'Code'}</span>
        <CopyButton text={text} label={title ? `Copy ${title}` : 'Copy code'} />
      </figcaption>
      <CodePre code={text} lang={lang} label={title ?? 'Code'} />
    </figure>
  );
}
