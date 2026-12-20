'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Button, Field, Input } from '@bilursag/solidui-react';
import { DEFAULT_BRAND } from '@bilursag/solidui-tokens';
import { parseHex, themeBuilderHref } from '@/lib/theme-url';
import { useScheme } from '../preview';
import { BrandPicker, useDemoBrand } from './demo-brand';

const shown = (hex: string) => hex.toUpperCase();

/** Anything but hex digits, # and spaces, or more than six digits: it can't become a color. */
const hopeless = (v: string) => /[^#0-9a-f\s]/i.test(v) || v.replace(/[#\s]/g, '').length > 6;

/**
 * The brand color as hex, with the native color picker in its swatch.
 * - Typing: each complete 6-digit value applies at once; while a value is
 *   incomplete the demos keep the last valid color.
 * - Pasting "0053cc", "#0053CC" or " #0053cc " works; the field shows the
 *   normalized value.
 * - The error shows as soon as the text can't become a color, or on leaving
 *   the field while it's incomplete. Escape puts the current color back.
 * - Picking a preset anywhere on the page updates the field.
 */
function BrandHexField() {
  const { brand, setBrand } = useDemoBrand();
  const [draft, setDraft] = React.useState(shown(brand));
  const [left, setLeft] = React.useState(false);

  // Follows the presets and the other pickers (the draft yields to a new brand).
  const [seen, setSeen] = React.useState(brand);
  if (seen !== brand) {
    setSeen(brand);
    if (parseHex(draft) !== brand) setDraft(shown(brand));
  }

  const parsed = parseHex(draft);
  const error = !parsed && (hopeless(draft) || left) ? 'Use 6 hex digits, like #0053CC.' : undefined;

  const change = (v: string) => {
    setDraft(v);
    setLeft(false);
    const hex = parseHex(v);
    if (hex) setBrand(hex);
  };

  return (
    <Field label="Hex color" error={error} className="font-marketing">
      <Input
        size="sm"
        value={draft}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="characters"
        maxLength={12}
        className="font-mono uppercase tabular-nums"
        onChange={(e) => change(e.target.value)}
        onPaste={(e) => {
          const hex = parseHex(e.clipboardData.getData('text'));
          if (!hex) return;
          e.preventDefault();
          setDraft(shown(hex));
          setLeft(false);
          setBrand(hex);
        }}
        onBlur={() => (parsed ? setDraft(shown(parsed)) : setLeft(true))}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && parsed) setDraft(shown(parsed));
          if (e.key === 'Escape') {
            setDraft(shown(brand));
            setLeft(false);
          }
        }}
        leading={
          <label className="relative flex size-5 shrink-0 cursor-pointer overflow-hidden rounded-[5px] focus-within:focus-ring">
            <span className="sr-only">Pick a brand color</span>
            <span
              aria-hidden
              className="size-full rounded-[5px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.14)] transition-colors duration-150 motion-reduce:transition-none dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22)]"
              style={{ background: brand }}
            />
            <input
              type="color"
              value={brand}
              onChange={(e) => change(shown(e.target.value))}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </label>
        }
        trailing={
          // Only once there is something to undo: back to SolidUI's own brand.
          brand !== DEFAULT_BRAND || draft !== shown(DEFAULT_BRAND) ? (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                setBrand(DEFAULT_BRAND);
                setDraft(shown(DEFAULT_BRAND));
                setLeft(false);
              }}
              aria-label="Reset to the default brand color"
              className="-mr-1.5 text-ink-2 hover:text-ink"
            >
              <RotateCcw /> Reset
            </Button>
          ) : undefined
        }
      />
    </Field>
  );
}

/** The presets (the same picker as the hero's and the showcase's) and the hex field. */
export function ThemePreviewControls() {
  const scheme = useScheme();
  return (
    <div className="flex flex-col gap-5">
      <BrandPicker name="theme-brand" scheme={scheme ?? 'light'} className="flex-row-reverse justify-end" />
      <BrandHexField />
    </div>
  );
}

/** Opens the theme builder on the color chosen here. */
export function ThemeBuilderLink() {
  const { brand } = useDemoBrand();
  return (
    <Button asChild size="lg" className="w-full sm:w-auto">
      <Link href={themeBuilderHref(brand)}>
        Open Theme Builder <ArrowRight />
      </Link>
    </Button>
  );
}
