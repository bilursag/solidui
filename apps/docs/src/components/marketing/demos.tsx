'use client';

/*
 * Pictures of a fictional product ("Encore", tickets for events) made of tokens
 * and SolidUI components, for the marketing docs and the landing example.
 * Flat on purpose: hairlines instead of shadows, no cards inside cards, the brand
 * color only where the product would use it. Nothing here is real data.
 */
import * as React from 'react';
import {
  ArrowUpRight, BarChart3, CalendarDays, Check, CheckCircle2, LayoutGrid, MapPin, Moon, ScanLine, Settings, Sparkles, Ticket,
  UsersRound, Zap,
} from 'lucide-react';
import {
  Avatar, AvatarGroup, Badge, BentoCard, BentoGrid, BentoVisual, BrowserFrame, Button, CtaBanner, CtaBannerContent,
  CtaBannerVisual, Feature, FeatureDescription, FeatureTitle, Footer, FooterBottom, FooterBrand, FooterColumn,
  FooterColumns, FooterLink, HeroActions, Input, LogoCloud, LogoCloudItem, PhoneFrame, PricingCard, PricingDescription,
  PricingFeature, PricingFeatures, PricingGrid, PricingName, PricingPrice, Progress, Rating, SectionDescription, SectionTitle,
  Testimonial, TestimonialAuthor, TestimonialMetric, TestimonialQuote, cn,
} from '@bilursag/solidui-react';

/** A tiny seeded random, so server and client draw the same picture. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
}

/* ───────────────────────── Stage art (stands in for a concert photo) ───────────────────────── */

/**
 * A night stage: brand and amber lights from above, light beams, haze and a
 * crowd in silhouette. Pure SVG, so it follows the brand and weighs nothing.
 */
export function DemoStage({
  className,
  seed = 3,
  rig = true,
  children,
}: {
  className?: string;
  seed?: number;
  /** The row of lamps along the top edge. Off on a phone, where the status bar sits there. */
  rig?: boolean;
  children?: React.ReactNode;
}) {
  const id = React.useId().replace(/:/g, '');
  const rand = seeded(seed);
  const heads: React.ReactNode[] = [];
  for (let i = 0; i < 46; i++) {
    const x = (i / 45) * 420 - 10 + rand() * 6;
    const y = 206 + rand() * 18;
    const r = 7 + rand() * 4;
    heads.push(<circle key={`h${i}`} cx={x} cy={y} r={r} />);
    heads.push(<rect key={`b${i}`} x={x - r * 1.5} y={y + r * 0.6} width={r * 3} height={40} rx={r} />);
    if (rand() > 0.82) heads.push(<rect key={`a${i}`} x={x + r * 0.6} y={y - 34} width={3.2} height={36} rx={1.6} transform={`rotate(${rand() * 24 - 12} ${x} ${y})`} />);
  }
  return (
    <div className={cn('relative isolate overflow-hidden bg-[#07080b] text-white', className)}>
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
        <defs>
          <radialGradient id={`${id}g`} cx="50%" cy="-10%" r="75%">
            <stop offset="0" style={{ stopColor: 'var(--sui-brand)', stopOpacity: 0.95 }} />
            <stop offset="1" style={{ stopColor: 'var(--sui-brand)', stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id={`${id}w`} cx="82%" cy="8%" r="45%">
            <stop offset="0" stopColor="#ffb547" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffb547" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}h`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.45" stopColor="#07080b" stopOpacity="0" />
            <stop offset="1" stopColor="#07080b" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#${id}g)`} />
        <rect width="400" height="240" fill={`url(#${id}w)`} />
        <g fill={`url(#${id}b)`}>
          <polygon points="150,0 160,0 60,240 10,240" />
          <polygon points="196,0 204,0 230,240 170,240" />
          <polygon points="240,0 250,0 390,240 340,240" />
          <polygon points="320,0 326,0 280,240 250,240" opacity="0.6" />
        </g>
        {rig && (
          <g fill="#fff">
            {[60, 130, 200, 270, 340].map((x) => (
              <circle key={x} cx={x} cy={6} r={2.4} opacity={0.9} />
            ))}
          </g>
        )}
        <rect width="400" height="240" fill={`url(#${id}h)`} />
        <g fill="#030405">{heads}</g>
      </svg>
      {children}
    </div>
  );
}

/* ───────────────────────── QR ───────────────────────── */

/** A QR-looking grid: three finder squares and a seeded pattern (not a real code). */
export function DemoQr({ className, seed = 7 }: { className?: string; seed?: number }) {
  const n = 25;
  const rand = seeded(seed);
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (!inFinder(x, y) && rand() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" />);
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width="7" height="7" rx="1.4" />
      <rect x={x + 1} y={y + 1} width="5" height="5" rx="0.9" className="fill-surface" />
      <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.6" />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className={cn('fill-ink', className)} aria-hidden shapeRendering="crispEdges">
      {cells}
      {finder(0, 0)}
      {finder(n - 7, 0)}
      {finder(0, n - 7)}
    </svg>
  );
}

/* ───────────────────────── Dashboard ───────────────────────── */

const sales = [18, 22, 20, 27, 25, 31, 36, 34, 41, 46, 44, 52, 58, 56, 63, 71, 69, 78, 84, 92];

/** A sales curve with a soft fill under it, in the brand color. */
export function DemoChart({ className, data = sales }: { className?: string; data?: number[] }) {
  const id = React.useId().replace(/:/g, '');
  const max = Math.max(...data) * 1.08;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * 100, 40 - (v / max) * 40] as const);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className={cn('block w-full overflow-visible', className)} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--sui-brand)', stopOpacity: 0.18 }} />
          <stop offset="1" style={{ stopColor: 'var(--sui-brand)', stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {[10, 20, 30].map((y) => (
        <line key={y} x1="0" x2="100" y1={y} y2={y} className="stroke-mk-line" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={`${line} L100,40 L0,40 Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" className="stroke-brand" strokeWidth="1.75" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

const kpis = [
  { k: 'Revenue', v: '$18,420', d: '+12.4%' },
  { k: 'Tickets sold', v: '3,218', d: '+8.1%' },
  { k: 'Checked in', v: '64%', d: 'Live' },
];

const orders = [
  { n: 'Camila Fuentes', t: '2 × General', p: '$96.00', s: 'Paid' },
  { n: 'Diego Araya', t: '1 × VIP', p: '$120.00', s: 'Paid' },
  { n: 'Javiera Mella', t: '4 × General', p: '$192.00', s: 'Paid' },
];

/** An organizer dashboard: a slim sidebar, KPIs split by hairlines, the sales curve and the latest orders. */
export function DemoDashboard({ compact }: { compact?: boolean }) {
  return (
    <div className="flex min-w-0 text-left font-marketing text-ink">
      {!compact && (
        <div aria-hidden className="hidden w-12 shrink-0 flex-col items-center gap-3 border-r border-mk-line py-4 text-ink-3 sm:flex">
          <span className="mb-2 flex size-6 items-center justify-center rounded-mk-sm bg-brand text-on-brand">
            <Ticket className="size-3.5" />
          </span>
          <LayoutGrid className="size-4 text-ink" />
          <BarChart3 className="size-4" />
          <ScanLine className="size-4" />
          <UsersRound className="size-4" />
          <Settings className="mt-auto size-4" />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-mk-line px-4 py-3">
          <div className="flex min-w-0 flex-col">
            <span className="text-[0.6875rem] text-ink-2">Summer Festival · Jan 16</span>
            <span className="truncate text-sm font-semibold tracking-[-0.01em]">Sales overview</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-mk-sm border border-mk-line px-2 py-0.5 text-[0.6875rem] font-medium text-ink-2">
            <span className="size-1.5 rounded-full bg-success" /> Live
          </span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-mk-line border-b border-mk-line">
          {kpis.map((m) => (
            <div key={m.k} className="flex min-w-0 flex-col gap-0.5 px-4 py-3">
              <span className="truncate text-[0.6875rem] text-ink-2">{m.k}</span>
              <span className="truncate text-base font-semibold tracking-[-0.02em] tabular-nums sm:text-lg">{m.v}</span>
              <span className="text-[0.6875rem] font-medium text-success-ink">{m.d}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 px-4 pb-3 pt-4">
          <div className="flex items-center justify-between text-[0.6875rem] text-ink-2">
            <span className="font-medium text-ink">Tickets per day</span>
            <span>Last 20 days</span>
          </div>
          <DemoChart className={compact ? 'h-20' : 'h-28'} />
        </div>
        {!compact && (
          <div className="flex flex-col border-t border-mk-line">
            {orders.map((o) => (
              <div key={o.n} className="flex items-center gap-3 border-b border-mk-line px-4 py-2 last:border-0">
                <Avatar name={o.n} size="xs" />
                <span className="min-w-0 flex-1 truncate text-xs font-medium">{o.n}</span>
                <span className="hidden text-xs text-ink-2 sm:inline">{o.t}</span>
                <span className="w-16 text-right text-xs font-medium tabular-nums">{o.p}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── Phone screens ───────────────────────── */

/*
 * Screens for a PhoneFrame. Each fills the screen (h-full), keeps text out of
 * the island and the home indicator with the frame's safe areas, and sizes its
 * spacing in cqw, the phone's width, so it scales with the frame.
 */

const signal = 'M1 9h1.6v2H1zM4.2 7h1.6v4H4.2zM7.4 4.5H9V11H7.4zM10.6 2h1.6v9h-1.6z';

/** The status bar: the time beside the island and the signal, Wi-Fi and battery on the other side. */
export function DemoStatusBar({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('absolute inset-x-0 top-[2.5cqw] z-10 flex h-[8.6cqw] items-center justify-between px-[8.5cqw] text-[3.7cqw] font-semibold tabular-nums', className)}>
      <span className="w-[22cqw] text-center">9:41</span>
      <span className="flex w-[22cqw] items-center justify-center gap-[1.2cqw]">
        <svg viewBox="0 0 13 12" className="h-[2.9cqw] fill-current"><path d={signal} /></svg>
        <svg viewBox="0 0 16 12" className="h-[2.9cqw] fill-none stroke-current" strokeWidth={1.7} strokeLinecap="round">
          <path d="M5.4 8a3.7 3.7 0 0 1 5.2 0M3 5.6a7.1 7.1 0 0 1 10 0M.9 3.2a10.1 10.1 0 0 1 14.2 0" />
          <circle cx="8" cy="10.4" r="1.1" className="fill-current stroke-none" />
        </svg>
        <svg viewBox="0 0 25 12" className="h-[2.9cqw]">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" className="fill-none stroke-current" opacity="0.4" />
          <rect x="2" y="2" width="15" height="8" rx="1.9" className="fill-current" />
          <path d="M23 4v4a2 2 0 0 0 0-4Z" className="fill-current" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/** The buyer's ticket, for a PhoneFrame: the event art, the QR and the details. */
export function DemoTicket() {
  return (
    <div className="relative flex h-full flex-col font-marketing">
      <DemoStatusBar className="text-white" />
      <DemoStage rig={false} className="flex h-[40%] shrink-0 flex-col justify-end gap-[1cqw] px-[7cqw] pb-[6cqw] pt-(--sui-phone-safe-top)">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.08em] text-white/70">Your ticket</span>
        <span className="text-base font-semibold leading-tight tracking-[-0.02em]">Summer Festival</span>
        <span className="flex items-center gap-1 text-[0.6875rem] text-white/80">
          <CalendarDays className="size-3" aria-hidden /> Sat, Jan 16 · 6 PM
        </span>
      </DemoStage>
      <div className="flex flex-1 flex-col items-center justify-center gap-[3.5cqw] px-[7cqw] py-[5cqw]">
        <DemoQr className="size-[54cqw]" />
        <span className="text-[0.625rem] font-medium tracking-[0.14em] text-ink-2">ENC-48A2-91F</span>
      </div>
      <div aria-hidden className="mx-[7cqw] border-t border-dashed border-mk-line-strong" />
      <dl className="grid grid-cols-3 gap-[3cqw] px-[7cqw] pb-[calc(var(--sui-phone-safe-bottom)+3cqw)] pt-[5.5cqw] text-[0.6875rem]">
        {[
          ['Access', 'General'],
          ['Gate', 'B'],
          ['Seat', 'Free'],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5">
            <dt className="text-ink-2">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The event page on a phone: the art, the ticket types and the total with fees included. */
export function DemoEventPage() {
  return (
    <div className="relative flex h-full flex-col font-marketing">
      <DemoStatusBar className="text-white" />
      <DemoStage seed={11} rig={false} className="flex h-[36%] shrink-0 flex-col justify-end px-[6cqw] pb-[5cqw] pt-(--sui-phone-safe-top)">
        <span className="w-fit rounded-mk-sm bg-white/15 px-1.5 py-0.5 text-[0.625rem] font-medium backdrop-blur">Music · Outdoors</span>
        <span className="mt-1.5 text-lg font-semibold leading-tight tracking-[-0.025em]">Summer Festival</span>
        <span className="flex items-center gap-1 text-[0.6875rem] text-white/80">
          <MapPin className="size-3" aria-hidden /> Central Park · Jan 16
        </span>
      </DemoStage>
      <div className="flex flex-1 flex-col gap-2 px-[6cqw] pb-[calc(var(--sui-phone-safe-bottom)+1cqw)] pt-[5cqw]">
        {[
          { n: 'General', p: '$48', q: 2, on: true },
          { n: 'VIP', p: '$120', q: 0 },
          { n: 'Balcony', p: '$64', q: 0, out: true },
        ].map((t) => (
          <div
            key={t.n}
            className={cn('flex items-center justify-between rounded-mk-md border px-3 py-2', t.on ? 'border-brand' : 'border-mk-line', t.out && 'opacity-50')}
          >
            <div className="flex flex-col">
              <span className="text-xs font-semibold">{t.n}</span>
              <span className="text-[0.6875rem] text-ink-2">{t.out ? 'Sold out' : `${t.p} · fees included`}</span>
            </div>
            <span className="text-xs font-semibold tabular-nums">{t.q || '—'}</span>
          </div>
        ))}
        <div className="mt-auto flex flex-col gap-2 border-t border-mk-line pt-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-ink-2">Total</span>
            <span className="font-semibold tabular-nums">$96.00</span>
          </div>
          <span className="flex h-9 items-center justify-center rounded-mk-md bg-brand text-xs font-medium text-on-brand">Buy 2 tickets</span>
        </div>
      </div>
    </div>
  );
}

/** The staff's scanner: a dark viewfinder over a ticket and the result. */
export function DemoScanApp() {
  return (
    <div className="dark relative flex h-full flex-col bg-canvas pb-(--sui-phone-safe-bottom) pt-(--sui-phone-safe-top) font-marketing text-ink">
      <DemoStatusBar />
      <div className="flex items-center justify-between px-[6cqw] pb-[4cqw] text-[0.6875rem]">
        <span className="font-semibold">Gate B</span>
        <span className="flex items-center gap-1 text-ink-2">
          <span className="size-1.5 rounded-full bg-success" /> Offline ready
        </span>
      </div>
      <div className="relative mx-[6cqw] flex aspect-square items-center justify-center rounded-mk-lg bg-[#16181c]">
        <span className="absolute inset-5 rounded-mk-md border-2 border-white/80 [mask:linear-gradient(#000_0_0)_0_0/30%_30%_no-repeat,linear-gradient(#000_0_0)_100%_0/30%_30%_no-repeat,linear-gradient(#000_0_0)_0_100%/30%_30%_no-repeat,linear-gradient(#000_0_0)_100%_100%/30%_30%_no-repeat]" />
        <div className="light rounded-mk-sm bg-surface p-2">
          <DemoQr className="size-20" seed={21} />
        </div>
        <span className="absolute inset-x-6 top-1/2 h-px bg-brand shadow-[0_0_12px_2px_var(--sui-brand)]" />
      </div>
      <div className="mx-[6cqw] mt-[5cqw] flex items-center gap-2.5 rounded-mk-md bg-success-tint px-3 py-2.5 text-success-ink">
        <CheckCircle2 className="size-4 shrink-0" aria-hidden />
        <div className="flex flex-col">
          <span className="text-xs font-semibold">Valid · General</span>
          <span className="text-[0.6875rem] opacity-90">Camila Fuentes · 1 of 2</span>
        </div>
      </div>
      <div className="mt-auto grid grid-cols-2 border-t border-mk-line text-center text-[0.6875rem]">
        <div className="flex flex-col py-3">
          <span className="text-sm font-semibold tabular-nums">2,061</span>
          <span className="text-ink-2">In</span>
        </div>
        <div className="flex flex-col border-l border-mk-line py-3">
          <span className="text-sm font-semibold tabular-nums">1,157</span>
          <span className="text-ink-2">To come</span>
        </div>
      </div>
    </div>
  );
}

/** A notification over a picture. */
export function DemoToast({ title, body, className }: { title: string; body: string; className?: string }) {
  return (
    <div className={cn('sui-marketing flex items-center gap-3 rounded-mk-lg border border-mk-line bg-surface p-3 pr-4 font-marketing shadow-mk-lg', className)}>
      <span className="flex size-8 items-center justify-center rounded-mk-md bg-success-tint text-success-ink">
        <Check className="size-4" aria-hidden />
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-semibold">{title}</span>
        <span className="text-[0.6875rem] text-ink-2">{body}</span>
      </div>
    </div>
  );
}

/* ───────────────────────── Hero visuals ───────────────────────── */

/** For a split hero: the dashboard, with the buyer's phone over its sidebar only, below the numbers (from 640 px). */
export function DemoHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-2xl sm:pb-24 lg:mr-0">
      <div className="sm:pl-36">
        <BrowserFrame url="encore.events/dashboard">
          <DemoDashboard />
        </BrowserFrame>
      </div>
      <PhoneFrame size="sm" className="absolute bottom-0 left-0 hidden sm:block">
        <DemoTicket />
      </PhoneFrame>
    </div>
  );
}

/** For a centered hero: the dashboard wide, the buyer's phone at its right edge. */
export function DemoHeroWide() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <BrowserFrame url="encore.events/dashboard" className="md:mr-36">
        <DemoDashboard />
      </BrowserFrame>
      <PhoneFrame size="sm" className="absolute -bottom-14 right-0 hidden md:block">
        <DemoTicket />
      </PhoneFrame>
    </div>
  );
}

/* ───────────────────────── Bento ───────────────────────── */

export function DemoScanner() {
  return (
    <div className="flex flex-col items-center gap-3 pb-6">
      <div className="relative rounded-mk-lg border border-mk-line bg-surface p-3">
        <DemoQr className="size-24" seed={21} />
        <span aria-hidden className="absolute inset-x-2 top-1/2 h-px bg-brand shadow-[0_0_10px_1px_var(--sui-brand)]" />
      </div>
      <span className="flex items-center gap-1.5 rounded-mk-md bg-success-tint px-2.5 py-1 text-xs font-medium text-success-ink">
        <CheckCircle2 className="size-3.5" aria-hidden /> Valid · General · Gate B
      </span>
    </div>
  );
}

export function DemoCapacity() {
  return (
    <div className="mb-6 flex w-full max-w-72 flex-col gap-3.5 rounded-mk-lg border border-mk-line bg-surface p-4">
      {[
        { z: 'General', v: 82 },
        { z: 'VIP', v: 100 },
        { z: 'Balcony', v: 56 },
      ].map((z) => (
        <div key={z.z} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium">{z.z}</span>
            {z.v === 100 ? <Badge variant="danger">Sold out</Badge> : <span className="tabular-nums text-ink-2">{z.v}%</span>}
          </div>
          <Progress value={z.v} aria-label={`${z.z} capacity`} className="h-1.5" />
        </div>
      ))}
    </div>
  );
}

export function DemoAudience() {
  return (
    <div className="mb-6 flex flex-col items-center gap-3">
      <AvatarGroup size="md">
        {['Ana Soto', 'Luis Pérez', 'Javiera Mella', 'Tomás Vidal', 'Rocío Lagos'].map((n) => <Avatar key={n} name={n} />)}
      </AvatarGroup>
      <span className="text-xs font-medium">12,480 attendees · 38% came back</span>
    </div>
  );
}

export function DemoBento() {
  return (
    <BentoGrid className="w-full">
      <BentoCard span={4}>
        <BentoVisual className="items-end">
          <BrowserFrame url="encore.events/dashboard" className="w-full max-w-xl translate-y-px rounded-b-none shadow-none">
            <DemoDashboard compact />
          </BrowserFrame>
        </BentoVisual>
        <Feature>
          <FeatureTitle>Live sales</FeatureTitle>
          <FeatureDescription>Revenue, tickets and check-ins by the minute. See what works while the doors are open.</FeatureDescription>
        </Feature>
      </BentoCard>
      <BentoCard span={2}>
        <BentoVisual><DemoScanner /></BentoVisual>
        <Feature>
          <FeatureTitle>QR at the door</FeatureTitle>
          <FeatureDescription>Every ticket is unique and checked in a second, even without a signal.</FeatureDescription>
        </Feature>
      </BentoCard>
      <BentoCard span={3}>
        <BentoVisual><DemoCapacity /></BentoVisual>
        <Feature>
          <FeatureTitle>Capacity by zone</FeatureTitle>
          <FeatureDescription>General, VIP or Balcony, each with its price and limit. Closed when it sells out.</FeatureDescription>
        </Feature>
      </BentoCard>
      <BentoCard span={3} tone="brand">
        <BentoVisual><DemoAudience /></BentoVisual>
        <Feature>
          <FeatureTitle>Know your audience</FeatureTitle>
          <FeatureDescription>Who came, how often and how to reach them for the next date.</FeatureDescription>
        </Feature>
      </BentoCard>
    </BentoGrid>
  );
}

/* ───────────────────────── Logos ───────────────────────── */

export function DemoLogos({ title = 'Promoters, clubs and festivals selling with Encore' }: { title?: string }) {
  return (
    <LogoCloud title={title} className="w-full">
      <LogoCloudItem><Sparkles aria-hidden /> Aurora</LogoCloudItem>
      <LogoCloudItem><Zap aria-hidden /> SATELLITE</LogoCloudItem>
      <LogoCloudItem className="font-serif italic tracking-normal">Wave Fest</LogoCloudItem>
      <LogoCloudItem><Ticket aria-hidden /> South Hall</LogoCloudItem>
      <LogoCloudItem className="uppercase tracking-[0.12em] text-[0.875rem]">Cordillera</LogoCloudItem>
      <LogoCloudItem><Moon aria-hidden /> Nocturne</LogoCloudItem>
    </LogoCloud>
  );
}

/* ───────────────────────── Testimonials ───────────────────────── */

export function DemoTestimonials() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Testimonial variant="featured" className="md:col-span-2 lg:col-span-1 lg:row-span-2">
        <TestimonialQuote>We went from 40-minute lines to people walking straight in. The live dashboard changed how we run a night.</TestimonialQuote>
        <TestimonialMetric value="−85%" label="time in line at the door" />
        <TestimonialAuthor name="Valentina Rojas" subtitle="Director, Aurora Productions" />
      </Testimonial>
      {[
        { q: 'I published the event in ten minutes and sold half the venue on the first day.', n: 'Matías Contreras', r: 'Satellite Club' },
        { q: 'Showing the final price with the fee included took our complaints to zero.', n: 'Fernanda Díaz', r: 'South Hall' },
        { q: 'Offline scanning saved us at a venue with no signal at all.', n: 'Ignacio Muñoz', r: 'Wave Fest' },
        { q: 'At last I know who comes to my parties, and I can invite them to the next one.', n: 'Catalina Reyes', r: 'Nocturne' },
      ].map((t) => (
        <Testimonial key={t.n}>
          <Rating value={5} size="sm" />
          <TestimonialQuote>{t.q}</TestimonialQuote>
          <TestimonialAuthor name={t.n} subtitle={t.r} />
        </Testimonial>
      ))}
    </div>
  );
}

/* ───────────────────────── Pricing ───────────────────────── */

export function DemoPricing() {
  return (
    <PricingGrid className="w-full">
      <PricingCard>
        <PricingName>Free events</PricingName>
        <PricingDescription>For events with free entry.</PricingDescription>
        <PricingPrice unit="forever" note="No card needed">$0</PricingPrice>
        <Button size="lg" variant="surface" block>Publish an event</Button>
        <PricingFeatures>
          <PricingFeature>Unlimited QR tickets</PricingFeature>
          <PricingFeature>Event page</PricingFeature>
          <PricingFeature>Scanner app</PricingFeature>
          <PricingFeature included={false}>Online payments</PricingFeature>
        </PricingFeatures>
      </PricingCard>
      <PricingCard featured>
        <PricingName badge="Recommended">Paid events</PricingName>
        <PricingDescription>Everything you need to sell.</PricingDescription>
        <PricingPrice unit="per ticket" note="Included in the price buyers see">8%</PricingPrice>
        <Button size="lg" block>Start selling</Button>
        <PricingFeatures>
          <PricingFeature>Everything in Free</PricingFeature>
          <PricingFeature>Online payments</PricingFeature>
          <PricingFeature>Live sales dashboard</PricingFeature>
          <PricingFeature>Capacity by zone</PricingFeature>
        </PricingFeatures>
      </PricingCard>
      <PricingCard>
        <PricingName>Promoters</PricingName>
        <PricingDescription>For many events a year.</PricingDescription>
        <PricingPrice note="Volume pricing">Custom</PricingPrice>
        <Button size="lg" variant="surface" block>Talk to sales</Button>
        <PricingFeatures>
          <PricingFeature>Everything in Paid</PricingFeature>
          <PricingFeature>Several accounts and roles</PricingFeature>
          <PricingFeature>Priority support on event day</PricingFeature>
          <PricingFeature>Custom domain</PricingFeature>
        </PricingFeatures>
      </PricingCard>
    </PricingGrid>
  );
}

/* ───────────────────────── CTA ───────────────────────── */

export function DemoCta({ tone = 'brand', visual = tone === 'brand' }: { tone?: 'brand' | 'dark' | 'muted'; visual?: boolean }) {
  return (
    <CtaBanner tone={tone} className="w-full">
      <CtaBannerContent>
        <SectionTitle>Your next event starts here</SectionTitle>
        <SectionDescription>Publish today and sell in minutes. No card, no contract.</SectionDescription>
        <HeroActions>
          <Button size="lg" variant={tone === 'brand' ? 'surface' : 'primary'}>Create an event</Button>
          <Button size="lg" variant="ghost" className={tone === 'brand' ? 'text-on-brand hover:bg-on-brand/10' : undefined}>
            Talk to sales <ArrowUpRight />
          </Button>
        </HeroActions>
      </CtaBannerContent>
      {visual && (
        <CtaBannerVisual className="self-stretch">
          <PhoneFrame className="absolute left-1/2 top-10 -translate-x-1/2">
            <DemoTicket />
          </PhoneFrame>
        </CtaBannerVisual>
      )}
    </CtaBanner>
  );
}

/* ───────────────────────── Brand and footer ───────────────────────── */

export function DemoWordmark() {
  return (
    <span className="flex items-center gap-2 font-marketing text-[1.0625rem] font-semibold tracking-[-0.03em] text-ink">
      <span className="inline-flex size-7 items-center justify-center rounded-mk-md bg-brand text-on-brand">
        <Ticket className="size-4" aria-hidden />
      </span>
      Encore
    </span>
  );
}

export function DemoFooter({ className, note }: { className?: string; note?: React.ReactNode }) {
  return (
    <Footer className={className}>
      <FooterBrand>
        <DemoWordmark />
        <p>Sell tickets and run the door at your events, from one place.</p>
        <form className="flex w-full flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
          <span className="text-[0.8125rem] font-medium">News for organizers</span>
          <div className="flex gap-2">
            <Input type="email" size="sm" aria-label="Email" placeholder="you@email.com" className="min-w-0 flex-1" />
            <Button size="sm" variant="surface" type="submit">Subscribe</Button>
          </div>
        </form>
      </FooterBrand>
      <FooterColumns>
        <FooterColumn title="Product">
          <FooterLink href="#">Ticketing</FooterLink>
          <FooterLink href="#">Scanner app</FooterLink>
          <FooterLink href="#">Pricing</FooterLink>
        </FooterColumn>
        <FooterColumn title="Organizers">
          <FooterLink href="#">Create an event</FooterLink>
          <FooterLink href="#">Guides</FooterLink>
          <FooterLink href="#">Customers</FooterLink>
        </FooterColumn>
        <FooterColumn title="Attendees">
          <FooterLink href="#">My tickets</FooterLink>
          <FooterLink href="#">Get the app</FooterLink>
          <FooterLink href="#">Help</FooterLink>
        </FooterColumn>
        <FooterColumn title="Legal">
          <FooterLink href="#">Terms</FooterLink>
          <FooterLink href="#">Privacy</FooterLink>
          <FooterLink href="#">Cookies</FooterLink>
        </FooterColumn>
      </FooterColumns>
      <FooterBottom>
        <span>© 2026 Encore Events</span>
        <span>{note ?? 'Made with SolidUI'}</span>
      </FooterBottom>
    </Footer>
  );
}
