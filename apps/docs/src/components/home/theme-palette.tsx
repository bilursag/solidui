'use client';

import * as React from 'react';
import Link from 'next/link';
import { Check, CircleCheck, TriangleAlert } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, cn } from '@bilursag/solidui-react';
import { checkContrast, contrast, type ColorScheme, type ColorToken } from '@bilursag/solidui-tokens';
import { themeBuilderHref } from '@/lib/theme-url';
import { useDemoBrand } from './demo-brand';

/** The tokens the brand color drives, by their real names. */
const tokens: ColorToken[] = ['brand', 'brand-hover', 'brand-press', 'brand-tint', 'brand-ink', 'on-brand', 'focus'];
const schemes: ColorScheme[] = ['light', 'dark'];
const label = { light: 'Light', dark: 'Dark' } as const;

/** Black or white, whichever reads better on `hex` (for the copied check mark). */
const markOn = (hex: string) => (contrast(hex, '#ffffff') >= contrast(hex, '#000000') ? '#ffffff' : '#000000');

/**
 * The generated brand tokens: a column per token, a row per scheme (on a phone,
 * the scheme the preview shows). A swatch copies its value; the value shows in
 * its tooltip and is read with its name.
 */
export function ThemePalette({ mode }: { mode: ColorScheme }) {
  const { theme } = useDemoBrand();
  const [copied, setCopied] = React.useState<string | null>(null);
  const [announce, setAnnounce] = React.useState('');
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [portal, setPortal] = React.useState<HTMLDivElement | null>(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (key: string, name: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      return; // No clipboard permission: the value is still in the tooltip and the label.
    }
    setCopied(key);
    setAnnounce(`Copied ${name}: ${hex}`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-mk-small font-medium text-ink">
          Generated tokens<span className="text-ink-2 md:hidden"> · {label[mode]}</span>
        </h3>
        <span className="hidden text-mk-small text-ink-2 sm:block">Select a swatch to copy it</span>
      </div>
      <TooltipProvider delayDuration={200}>
        <div className="grid grid-cols-4 gap-x-2 gap-y-3 sm:grid-cols-7 md:grid-cols-[auto_repeat(7,minmax(0,1fr))]">
          {/* Row names, from 768 px (both schemes show). */}
          <div aria-hidden className="hidden flex-col gap-1.5 pr-2 text-mk-small text-ink-2 md:flex">
            <span className="h-4" />
            {schemes.map((s) => (
              <span key={s} className="flex h-9 items-center">{label[s]}</span>
            ))}
          </div>
          {tokens.map((t) => (
            <div key={t} className="flex min-w-0 flex-col gap-1.5">
              <span className="truncate font-mono text-[11px] leading-4 text-ink-2" title={t}>{t}</span>
              {schemes.map((s) => {
                const hex = theme.colors[s][t];
                const key = `${s}-${t}`;
                const name = `${t}, ${s}`;
                return (
                  <Tooltip key={s}>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => copy(key, name, hex.toUpperCase())}
                        aria-label={`Copy ${name}: ${hex.toUpperCase()}`}
                        className={cn(
                          'flex h-9 w-full items-center justify-center rounded-mk-sm shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] outline-none transition-[background-color,scale] duration-200 ease-mk focus-visible:focus-ring active:scale-[0.97] motion-reduce:transition-none dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]',
                          s !== mode && 'max-md:hidden',
                        )}
                        style={{ background: hex }}
                      >
                        {copied === key && <Check aria-hidden className="size-4" style={{ color: markOn(hex) }} />}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent container={portal} className="font-marketing">
                      {copied === key ? 'Copied' : `${label[s]} · ${hex.toUpperCase()}`}
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          ))}
        </div>
      </TooltipProvider>
      <span className="sr-only" aria-live="polite">{announce}</span>
      {/* Tooltips mount here: inside the section, so they keep its Marketing look. */}
      <div ref={setPortal} />
    </div>
  );
}

/**
 * The contrast checks of the tokens package (the same pairs the theme builder
 * lists), counted on both schemes. Color pairs only: it is no claim about a
 * whole interface.
 */
export function ContrastSummary() {
  const { theme, brand } = useDemoBrand();
  const results = React.useMemo(() => checkContrast(theme), [theme]);
  const failing = results.filter((r) => !r.pass).length;
  return (
    <p aria-live="polite" className="flex items-start gap-2.5 text-mk-small text-ink-2">
      {failing === 0 ? (
        <>
          <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-ink" />
          <span>
            <span className="font-medium text-ink">{results.length} of {results.length} contrast checks pass</span> across
            light and dark, against WCAG AA.
          </span>
        </>
      ) : (
        <>
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-warning-ink" />
          <span>
            <span className="font-medium text-ink">
              {failing} of {results.length} contrast {failing === 1 ? 'check needs' : 'checks need'} attention.
            </span>{' '}
            A deeper or more saturated color usually fixes them.{' '}
            <Link
              href={themeBuilderHref(brand)}
              className="font-medium text-ink underline decoration-mk-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-visible:focus-ring focus-visible:rounded-[3px]"
            >
              See the pairs
            </Link>
          </span>
        </>
      )}
    </p>
  );
}
