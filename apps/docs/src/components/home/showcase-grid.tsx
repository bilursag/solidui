'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, cn } from '@bilursag/solidui-react';
import { Themed, useScheme } from '../preview';
import { BrandPicker, useDemoBrand } from './demo-brand';
import {
  AccountSettings, AssetUpload, Checkout, NotificationPreferences, StayBooking, TeamManagement,
} from './showcase-examples';

interface TileProps {
  id?: string;
  /** The example's name, for screen readers (the tile's accessible name). */
  title: string;
  /** The components it's made of, each linked to its docs page. */
  parts: { label: string; slug: string }[];
  className?: string;
  children: React.ReactNode;
}

/**
 * One example: a Marketing tile (hairline, small radius) whose stage is back in
 * the core look (`sui-core`), with the components it uses linked underneath.
 */
function Tile({ id, title, parts, className, children }: TileProps) {
  return (
    <article
      id={id}
      aria-label={title}
      className={cn('@container/tile flex min-w-0 flex-col overflow-hidden rounded-mk-xl border border-mk-line bg-surface', className)}
    >
      <div className="sui-core flex flex-1 flex-col p-4 @[22rem]/tile:p-6">{children}</div>
      <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 border-t border-mk-line px-4 py-3 text-mk-small text-ink-3 @[22rem]/tile:px-6">
        {parts.map((p, i) => (
          <React.Fragment key={p.slug + p.label}>
            {i > 0 && <span aria-hidden>·</span>}
            <Link
              href={`/docs/${p.slug}`}
              className="rounded-[4px] text-ink-2 outline-none transition-colors duration-(--sui-dur-fast) hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
            >
              {p.label}
            </Link>
          </React.Fragment>
        ))}
      </p>
    </article>
  );
}

/** The same brand picker as the hero's, here for visitors who scrolled past it. */
export function ShowcaseBrandPicker() {
  const scheme = useScheme();
  return <BrandPicker name="showcase-brand" scheme={scheme ?? 'light'} />;
}

/*
 * Layout. The six tiles are direct grid items, in an order that reads well and
 * pairs tiles of similar height: account, upload, checkout, then dates,
 * notifications, team.
 * - From 1280 px, three columns of two tiles, in reading order (the first three
 *   on top). Each column splits at its own height; four auto rows carry the
 *   split points and each tile spans its part of the column, so the bottoms
 *   line up with little space left over. Tiles are 389 px wide there at every
 *   window size (the container stops at 1280 px).
 * - From 768 px, two columns: the same order makes pairs of similar height.
 * - Below, one column: the first four, and a button that shows the other two
 *   (six full-width tiles would be a very long scroll on a phone).
 */
const place = {
  account: 'xl:col-start-1 xl:row-start-1 xl:row-span-2',
  upload: 'xl:col-start-2 xl:row-start-1',
  checkout: 'xl:col-start-3 xl:row-start-1 xl:row-span-3',
  dates: 'xl:col-start-1 xl:row-start-3 xl:row-span-2',
  notifications: 'xl:col-start-2 xl:row-start-2 xl:row-span-3',
  team: 'xl:col-start-3 xl:row-start-4',
} as const;

export function ShowcaseGrid() {
  const scheme = useScheme();
  const { theme } = useDemoBrand();
  const [portal, setPortal] = React.useState<HTMLElement | null>(null);
  const [more, setMore] = React.useState(false);
  const moreId = React.useId();
  const extra = more ? '' : 'max-md:hidden';

  return (
    <Themed theme={theme} scheme={scheme} className="bg-transparent">
      {/* Selects and menus open here, inside the demo's brand and the core look. */}
      <div ref={setPortal} className="sui-core" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Tile title="Account settings" className={place.account} parts={[
          { label: 'Avatar', slug: 'avatar' },
          { label: 'Input', slug: 'input' },
          { label: 'Button', slug: 'button' },
          { label: 'Badge', slug: 'badge' },
        ]}>
          <AccountSettings />
        </Tile>
        <Tile title="Image upload" className={place.upload} parts={[
          { label: 'FileUpload', slug: 'file-upload' },
          { label: 'Progress', slug: 'progress' },
          { label: 'Alert', slug: 'alert' },
          { label: 'Toast', slug: 'toast' },
        ]}>
          <AssetUpload />
        </Tile>
        <Tile title="Checkout" className={place.checkout} parts={[
          { label: 'QuantityStepper', slug: 'quantity-stepper' },
          { label: 'Input', slug: 'input' },
          { label: 'Button', slug: 'button' },
        ]}>
          <Checkout />
        </Tile>
        <Tile title="Date selection" className={place.dates} parts={[
          { label: 'Calendar', slug: 'date-picker' },
          { label: 'Badge', slug: 'badge' },
          { label: 'Button', slug: 'button' },
        ]}>
          <StayBooking />
        </Tile>
        <Tile title="Notification preferences" id={`${moreId}-1`} className={cn(place.notifications, extra)} parts={[
          { label: 'Switch', slug: 'switch' },
          { label: 'Checkbox', slug: 'checkbox' },
          { label: 'RadioGroup', slug: 'radio-group' },
          { label: 'Field', slug: 'field' },
        ]}>
          <NotificationPreferences />
        </Tile>
        <Tile title="Team management" id={`${moreId}-2`} className={cn(place.team, extra)} parts={[
          { label: 'Avatar', slug: 'avatar' },
          { label: 'Select', slug: 'select' },
          { label: 'DropdownMenu', slug: 'dropdown-menu' },
          { label: 'Badge', slug: 'badge' },
        ]}>
          <TeamManagement portal={portal} />
        </Tile>
      </div>
      <Button
        variant="secondary"
        block
        className="mt-4 md:hidden"
        aria-expanded={more}
        aria-controls={`${moreId}-1 ${moreId}-2`}
        onClick={() => setMore((m) => !m)}
      >
        {more ? 'Show fewer examples' : 'Show 2 more examples'}
      </Button>
    </Themed>
  );
}
