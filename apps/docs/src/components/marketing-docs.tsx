'use client';

import * as React from 'react';
import {
  ArrowRight, BarChart3, CalendarDays, CalendarPlus, CheckCircle2, Gauge, MapPin, Moon, PlayCircle, QrCode, ReceiptText,
  Sparkles, Ticket, UsersRound, WifiOff, Zap,
} from 'lucide-react';
import {
  Announcement, Avatar, AvatarGroup, Backdrop, Badge, BentoCard, BentoGrid, BentoVisual, BrowserFrame, Button, Container,
  CtaBanner, CtaBannerContent, CtaBannerVisual, Eyebrow, Feature, FeatureDescription, FeatureIcon, FeatureList, FeatureTitle,
  Footer, FooterBottom, FooterBrand, FooterColumn, FooterColumns, FooterLink, GradientText, Hero, HeroActions, HeroContent,
  HeroDescription, HeroTitle, HeroVisual, Input, LogoCloud, LogoCloudItem, PhoneFrame, PricingCard, PricingDescription,
  PricingFeature, PricingFeatures, PricingGrid, PricingName, PricingPrice, Progress, Rating, Section, SectionDescription,
  SectionHeader, SectionTitle, Split, Stat, Stats, Step, Steps, Testimonial, TestimonialAuthor, TestimonialMetric,
  TestimonialQuote, cn,
} from '@bilursag/solidui-react';
import { CodeBlock } from './code';
import { DemoRow, PropsTable, Section as DocsSection, Showcase } from './parts';

const importFrom = (names: string) => `import { ${names} } from '@bilursag/solidui-react'`;

/* ───────────────────────── Shared demo pictures ───────────────────────── */

/** A QR-looking grid: three finder squares and a seeded pattern (not a real code). */
export function DemoQr({ className, seed = 7 }: { className?: string; seed?: number }) {
  const n = 25;
  let s = seed;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const cells: React.ReactNode[] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (!inFinder(x, y) && rand() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" />);
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width="7" height="7" rx="1.6" />
      <rect x={x + 1} y={y + 1} width="5" height="5" rx="1.1" className="fill-surface" />
      <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.8" />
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

const bars = [32, 45, 38, 52, 48, 66, 58, 74, 70, 88, 82, 100];

/** An organizer dashboard made of tokens: KPIs, a chart and the latest orders. */
export function DemoDashboard({ compact }: { compact?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-3 p-4 text-left">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-col">
          <span className="text-micro font-semibold text-ink-3">Summer Festival</span>
          <span className="truncate font-heading text-body font-bold">Sales overview</span>
        </div>
        <Badge variant="success" className="gap-1.5">
          <span className="size-1.5 rounded-pill bg-success" /> Live
        </Badge>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { k: 'Revenue', v: '$18.4K', d: '+12%' },
          { k: 'Tickets', v: '3,218', d: '+8%' },
          { k: 'Check-ins', v: '64%', d: 'today' },
        ].map((m) => (
          <div key={m.k} className="flex min-w-0 flex-col gap-0.5 rounded-row bg-surface p-3 shadow-soft">
            <span className="text-micro font-semibold text-ink-3">{m.k}</span>
            <span className="truncate font-heading text-body font-bold sm:text-heading">{m.v}</span>
            <span className="text-micro font-bold text-success-ink">{m.d}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 rounded-row bg-surface p-3 shadow-soft">
        <span className="text-caption font-semibold">Sales per week</span>
        <div className={cn('flex items-end gap-1.5', compact ? 'h-16' : 'h-24')}>
          {bars.map((h, i) => (
            <div
              key={i}
              className={cn('flex-1 rounded-t-[5px]', i === bars.length - 1 ? 'bg-brand-gradient' : 'bg-brand-tint')}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      {!compact && (
        <div className="flex flex-col gap-1 rounded-row bg-surface p-2 shadow-soft">
          {[
            { n: 'Camila Fuentes', p: '$48.00' },
            { n: 'Diego Araya', p: '$90.00' },
          ].map((o) => (
            <div key={o.n} className="flex items-center gap-2.5 rounded-item px-1.5 py-1">
              <Avatar name={o.n} size="xs" />
              <span className="min-w-0 flex-1 truncate text-caption font-semibold">{o.n}</span>
              <span className="text-caption font-bold">{o.p}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** The buyer's ticket, for a PhoneFrame. */
export function DemoTicket() {
  return (
    <>
      <div className="flex flex-col gap-1 bg-brand-gradient px-4 pb-5 pt-9 text-on-brand">
        <span className="text-micro font-semibold opacity-80">Your ticket</span>
        <span className="font-heading text-body font-bold leading-tight">Summer Festival</span>
        <span className="flex items-center gap-1 text-micro font-medium opacity-85">
          <CalendarDays className="size-3" aria-hidden /> Sat, Jan 16 · 6 PM
        </span>
      </div>
      <div className="relative mx-3 -mt-3 flex flex-col items-center gap-2 rounded-row bg-surface p-3 shadow-soft">
        <DemoQr className="size-32" />
        <span className="text-micro font-bold tracking-widest text-ink-3">ENC-48A2-91F</span>
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex flex-col">
          <span className="text-micro font-semibold text-ink-3">Access</span>
          <span className="text-caption font-bold">General</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-micro font-semibold text-ink-3">Gate</span>
          <span className="text-caption font-bold">B</span>
        </div>
      </div>
    </>
  );
}

/** A notification card floating over a picture. */
export function DemoToast({ title, body, className }: { title: string; body: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 rounded-row bg-surface/90 p-3 pr-4 shadow-overlay backdrop-blur-md', className)}>
      <span className="flex size-9 items-center justify-center rounded-item bg-success-tint text-success-ink">
        <CheckCircle2 className="size-4.5" aria-hidden />
      </span>
      <div className="flex flex-col">
        <span className="text-caption font-bold">{title}</span>
        <span className="text-micro font-medium text-ink-2">{body}</span>
      </div>
    </div>
  );
}

export function DemoHeroVisual() {
  return (
    <div className="relative mx-auto max-w-2xl lg:mr-0">
      <div className="lg:pl-10">
        <BrowserFrame url="encore.events/dashboard">
          <DemoDashboard />
        </BrowserFrame>
      </div>
      <PhoneFrame className="absolute -bottom-14 -left-2 hidden rotate-[-4deg] sm:block lg:-left-10">
        <DemoTicket />
      </PhoneFrame>
      <DemoToast title="New order" body="2 × General · 3 s ago" className="absolute -right-3 -top-6 hidden sm:flex" />
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export function HeroSection() {
  return (
    <DocsSection
      id="hero"
      eyebrow="Marketing"
      title="Hero"
      description="The first section of a landing page: an announcement, a big title, a line on what the product does, the main actions and a picture of it. Split puts the picture beside the text; centered puts it underneath. A Backdrop of dots or a grid, with a soft glow in the brand gradient, sits behind. Web only."
      importLine={importFrom('Hero, HeroContent, HeroTitle, HeroDescription, HeroActions, HeroVisual, Announcement')}
    >
      <Showcase stacked>
        <DemoRow label='layout="split" (default), with a BrowserFrame, a PhoneFrame and a floating card'>
          <Hero className="w-full pb-24 pt-6 sm:pb-24 sm:pt-6">
            <HeroContent>
              <Announcement tag="New" href="#hero">Offline scanning for your staff</Announcement>
              <HeroTitle>
                Sell tickets. <GradientText>Fill your venue.</GradientText>
              </HeroTitle>
              <HeroDescription>
                Create your event, sell QR tickets and run the door from one dashboard. No monthly fees.
              </HeroDescription>
              <HeroActions>
                <Button size="lg">Create an event <ArrowRight /></Button>
                <Button size="lg" variant="surface"><PlayCircle /> Watch the demo</Button>
              </HeroActions>
              <div className="flex items-center gap-4">
                <AvatarGroup size="sm" max={4}>
                  {['Ana Soto', 'Luis Pérez', 'Javiera Mella', 'Tomás Vidal', 'Rocío Lagos'].map((n) => <Avatar key={n} name={n} />)}
                </AvatarGroup>
                <div className="flex flex-col gap-0.5">
                  <Rating value={4.9} size="sm" showValue />
                  <span className="text-caption font-medium text-ink-2">from 1,200 organizers</span>
                </div>
              </div>
            </HeroContent>
            <HeroVisual>
              <DemoHeroVisual />
            </HeroVisual>
          </Hero>
        </DemoRow>
        <DemoRow label='layout="centered", backdrop="grid"'>
          <Hero layout="centered" backdrop="grid" className="w-full pb-6 pt-6 sm:pb-6 sm:pt-6">
            <HeroContent>
              <Announcement tag="Beta">Seat maps are here</Announcement>
              <HeroTitle>
                Every seat, <GradientText>sold.</GradientText>
              </HeroTitle>
              <HeroDescription>Pricing by zone, live capacity and a checkout that takes ten seconds.</HeroDescription>
              <HeroActions>
                <Button size="lg">Start selling</Button>
                <Button size="lg" variant="ghost">Talk to sales</Button>
              </HeroActions>
            </HeroContent>
          </Hero>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'layout', type: "'split' | 'centered'", default: "'split'", description: 'On <Hero>: the text on the left and the HeroVisual on the right (stacked below 1024 px), or everything centered with the visual underneath.' },
          { name: 'backdrop', type: "'dots' | 'grid' | 'none' | false", default: "'dots'", description: 'On <Hero>: the pattern behind it, with the brand glow. none keeps only the glow; false removes both.' },
          { name: 'HeroContent', type: 'component', default: '—', description: 'The text column. It fades in when the page loads.' },
          { name: 'HeroTitle', type: 'component', default: '—', description: 'The page’s <h1>: 44 px on phones, up to 68 px on a desktop, extra bold. Wrap a few words in GradientText. asChild renders your own element.' },
          { name: 'HeroDescription', type: 'component', default: '—', description: 'A sentence or two on what the product does, in large text, at most 576 px wide.' },
          { name: 'HeroActions', type: 'component', default: '—', description: 'The buttons, in a row that wraps. size="lg" Buttons fit best: a primary one and a surface or ghost one.' },
          { name: 'HeroVisual', type: 'component', default: '—', description: 'The picture: a BrowserFrame, a PhoneFrame, an image. Position floating cards inside it with absolute classes.' },
          { name: 'Announcement', type: 'component', default: '—', description: 'A pill link to news, with a tag in the brand gradient and an arrow that moves on hover. tag sets the word; asChild renders your router’s Link.' },
        ]}
      />
      <CodeBlock
        code={`
<Hero>
  <HeroContent>
    <Announcement tag="New" asChild>
      <Link href="/blog/offline">Offline scanning for your staff</Link>
    </Announcement>
    <HeroTitle>
      Sell tickets. <GradientText>Fill your venue.</GradientText>
    </HeroTitle>
    <HeroDescription>Create your event, sell QR tickets and run the door from one dashboard.</HeroDescription>
    <HeroActions>
      <Button size="lg">Create an event <ArrowRight /></Button>
      <Button size="lg" variant="surface">Watch the demo</Button>
    </HeroActions>
  </HeroContent>
  <HeroVisual>
    <BrowserFrame url="encore.events/dashboard">
      <img src="/dashboard.png" alt="The sales dashboard" />
    </BrowserFrame>
  </HeroVisual>
</Hero>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export function MarketingSectionSection() {
  return (
    <DocsSection
      id="section"
      eyebrow="Marketing"
      title="Section"
      description="The frame of a marketing page. Section is a band with a tone and room above and below, its content centered in a Container. SectionHeader goes on top of most of them: an Eyebrow, a SectionTitle and a SectionDescription. GradientText paints a few words with the brand gradient, and Backdrop draws dots or a grid with a soft glow behind any section. Web only."
      importLine={importFrom('Section, SectionHeader, SectionTitle, SectionDescription, Eyebrow, GradientText, Container, Backdrop')}
    >
      <Showcase stacked>
        <DemoRow label="Tones: canvas (default), panel, brand and dark. dark stays dark in light mode too">
          <div className="flex w-full flex-col gap-3">
            {(['canvas', 'panel', 'brand', 'dark'] as const).map((tone) => (
              <Section key={tone} tone={tone} spacing="sm" className="overflow-hidden rounded-card">
                <SectionHeader>
                  <Eyebrow>tone="{tone}"</Eyebrow>
                  <SectionTitle>
                    From the sale <GradientText>to the door</GradientText>
                  </SectionTitle>
                  <SectionDescription>Tools so buyers pay in seconds and your staff has a calm night.</SectionDescription>
                </SectionHeader>
              </Section>
            ))}
          </div>
        </DemoRow>
        <DemoRow label='SectionHeader align="start", over a Backdrop'>
          <div className="relative isolate w-full overflow-hidden rounded-card py-10">
            <Backdrop pattern="grid" />
            <Container>
              <SectionHeader align="start">
                <Eyebrow>Pricing</Eyebrow>
                <SectionTitle>No monthly fee. You pay when you sell.</SectionTitle>
                <SectionDescription>Publishing is free. A service fee applies only to paid tickets.</SectionDescription>
              </SectionHeader>
            </Container>
          </div>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'tone', type: "'canvas' | 'panel' | 'brand' | 'dark'", default: "'canvas'", description: 'On <Section>: the page color, a step darker, the brand gradient with on-brand text, or dark in light and dark mode alike (the tokens switch to dark inside, so every component follows).' },
          { name: 'spacing', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'On <Section>: room above and below. sm is 48–64 px, md 80–112 px, lg 96–144 px, growing with the screen.' },
          { name: 'width', type: "'narrow' | 'default' | 'wide' | false", default: "'default'", description: 'On <Section> and <Container>: 768, 1280 or 1440 px at most. false on Section leaves the content full width.' },
          { name: 'align', type: "'center' | 'start'", default: "'center'", description: 'On <SectionHeader>: centered over the section, or lined up with its left edge (beside a picture, in a Split).' },
          { name: 'SectionTitle', type: 'component', default: '—', description: 'An <h2> in the heading font, 30 px on phones and 44 px from 640 px. asChild renders an <h1> or your own element.' },
          { name: 'Eyebrow', type: 'component', default: '—', description: 'A short label over a title, after a dot in the brand gradient.' },
          { name: 'GradientText', type: 'component', default: '—', description: 'Paints its text with the brand gradient. Keep it to a few words of a title. On a brand surface it takes the on-brand color.' },
          { name: 'pattern', type: "'dots' | 'grid' | 'none'", default: "'dots'", description: 'On <Backdrop>: the pattern, fading out from the top. It fills its parent, which needs relative isolate (Section and Hero have both).' },
          { name: 'glow', type: 'boolean', default: 'true', description: 'On <Backdrop>: the soft brand-colored light at the top.' },
        ]}
      />
      <CodeBlock
        code={`
<Section id="features" tone="panel">
  <SectionHeader>
    <Eyebrow>Everything in one place</Eyebrow>
    <SectionTitle>
      From the sale <GradientText>to the door</GradientText>
    </SectionTitle>
    <SectionDescription>Tools so buyers pay in seconds and your staff has a calm night.</SectionDescription>
  </SectionHeader>
  <FeatureList className="mt-14">…</FeatureList>
</Section>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Features ───────────────────────── */

export function FeatureSection() {
  return (
    <DocsSection
      id="feature"
      eyebrow="Marketing"
      title="Feature and Split"
      description="Feature is one thing the product does: an icon in a tinted square, a title and a line. FeatureList lays them out in a grid of up to four columns. Split puts text beside a picture from 1024 px; alternate reverse down the page so the pictures zigzag. On a brand surface the icon and the text switch to on-brand colors by themselves. Web only."
      importLine={importFrom('Feature, FeatureIcon, FeatureTitle, FeatureDescription, FeatureList, Split')}
    >
      <Showcase stacked>
        <DemoRow label="FeatureList with three columns (default)">
          <FeatureList className="w-full">
            <Feature>
              <FeatureIcon><QrCode /></FeatureIcon>
              <FeatureTitle>QR tickets</FeatureTitle>
              <FeatureDescription>Every ticket is unique and checked in a second, even offline.</FeatureDescription>
            </Feature>
            <Feature>
              <FeatureIcon><BarChart3 /></FeatureIcon>
              <FeatureTitle>Live sales</FeatureTitle>
              <FeatureDescription>Revenue, tickets sold and check-ins by the minute.</FeatureDescription>
            </Feature>
            <Feature>
              <FeatureIcon><ReceiptText /></FeatureIcon>
              <FeatureTitle>The final price</FeatureTitle>
              <FeatureDescription>Fees included and itemized, so nobody drops out at checkout.</FeatureDescription>
            </Feature>
          </FeatureList>
        </DemoRow>
        <DemoRow label='Split, with inline Features in one column and a picture'>
          <Split className="w-full">
            <div className="flex flex-col gap-8">
              <SectionHeader align="start">
                <Eyebrow>For your staff</Eyebrow>
                <SectionTitle>The door, under control</SectionTitle>
                <SectionDescription>The scanner app checks each ticket in a second and warns when it was used.</SectionDescription>
              </SectionHeader>
              <FeatureList columns={1}>
                <Feature layout="inline">
                  <FeatureIcon><WifiOff /></FeatureIcon>
                  <div>
                    <FeatureTitle>Works offline</FeatureTitle>
                    <FeatureDescription>Checks tickets without a signal and syncs when it’s back.</FeatureDescription>
                  </div>
                </Feature>
                <Feature layout="inline">
                  <FeatureIcon><UsersRound /></FeatureIcon>
                  <div>
                    <FeatureTitle>Scanner teams</FeatureTitle>
                    <FeatureDescription>Invite your staff and choose which gates each one runs.</FeatureDescription>
                  </div>
                </Feature>
              </FeatureList>
            </div>
            <div className="relative flex items-center justify-center rounded-panel bg-brand-gradient p-10">
              <PhoneFrame className="rotate-3"><DemoTicket /></PhoneFrame>
            </div>
          </Split>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'layout', type: "'stacked' | 'inline'", default: "'stacked'", description: 'On <Feature>: the icon above the text, or beside it. Inline, wrap the title and the description in a <div>.' },
          { name: 'FeatureIcon', type: 'component', default: '—', description: 'The icon in a tinted square: 40 px stacked, 36 px inline. On a brand surface it turns translucent white. Hidden from screen readers.' },
          { name: 'FeatureTitle', type: 'component', default: '—', description: 'An <h3>: bold in the heading font, or semibold body text when inline.' },
          { name: 'FeatureDescription', type: 'component', default: '—', description: 'A line or two in the secondary text color.' },
          { name: 'columns', type: '1 | 2 | 3 | 4', default: '3', description: 'On <FeatureList>: columns on wide screens; they drop to 2 and then 1. Each child goes in its own <li>.' },
          { name: 'reverse', type: 'boolean', default: 'false', description: 'On <Split>: the second child (the picture) on the left from 1024 px. On phones the order stays as written.' },
        ]}
      />
      <CodeBlock
        code={`
<Split reverse>
  <div className="flex flex-col gap-8">
    <SectionHeader align="start">…</SectionHeader>
    <FeatureList columns={1}>
      <Feature layout="inline">
        <FeatureIcon><WifiOff /></FeatureIcon>
        <div>
          <FeatureTitle>Works offline</FeatureTitle>
          <FeatureDescription>Checks tickets without a signal.</FeatureDescription>
        </div>
      </Feature>
    </FeatureList>
  </div>
  <PhoneFrame>…</PhoneFrame>
</Split>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Bento ───────────────────────── */

export function DemoScanner() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative rounded-sheet bg-surface p-4 shadow-raised">
        <DemoQr className="size-28" seed={21} />
        <div className="absolute inset-x-3 top-1/2 h-0.5 rounded-pill bg-brand-gradient shadow-[0_0_16px_var(--sui-brand)]" aria-hidden />
      </div>
      <span className="flex items-center gap-2 rounded-pill bg-success-tint px-3 py-1.5 text-caption font-bold text-success-ink">
        <CheckCircle2 className="size-4" aria-hidden /> Valid · General
      </span>
    </div>
  );
}

export function DemoCapacity() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-3 rounded-row bg-surface p-4 shadow-raised">
      {[
        { z: 'General', v: 82 },
        { z: 'VIP', v: 100 },
        { z: 'Balcony', v: 56 },
      ].map((z) => (
        <div key={z.z} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-caption font-semibold">
            <span>{z.z}</span>
            {z.v === 100 ? <Badge variant="danger">Sold out</Badge> : <span className="text-ink-3">{z.v}%</span>}
          </div>
          <Progress value={z.v} aria-label={`${z.z} capacity`} />
        </div>
      ))}
    </div>
  );
}

export function DemoBento() {
  return (
    <BentoGrid className="w-full">
      <BentoCard span={4}>
        <BentoVisual>
          <div className="w-full max-w-xl translate-y-6">
            <BrowserFrame url="encore.events/dashboard"><DemoDashboard compact /></BrowserFrame>
          </div>
        </BentoVisual>
        <Feature>
          <FeatureIcon><BarChart3 /></FeatureIcon>
          <FeatureTitle>Live sales</FeatureTitle>
          <FeatureDescription>Revenue, tickets sold and check-ins by the minute. See what works while it happens.</FeatureDescription>
        </Feature>
      </BentoCard>
      <BentoCard span={2}>
        <BentoVisual><DemoScanner /></BentoVisual>
        <Feature>
          <FeatureIcon><QrCode /></FeatureIcon>
          <FeatureTitle>QR at the door</FeatureTitle>
          <FeatureDescription>Every ticket is unique and checked at once, even without a signal.</FeatureDescription>
        </Feature>
      </BentoCard>
      <BentoCard span={3}>
        <BentoVisual><DemoCapacity /></BentoVisual>
        <Feature>
          <FeatureIcon><Gauge /></FeatureIcon>
          <FeatureTitle>Capacity by zone</FeatureTitle>
          <FeatureDescription>Seats for General, VIP or Balcony, closed when they sell out.</FeatureDescription>
        </Feature>
      </BentoCard>
      <BentoCard span={3} tone="brand">
        <BentoVisual>
          <div className="flex flex-col items-center gap-3">
            <AvatarGroup size="lg">
              {['Ana Soto', 'Luis Pérez', 'Javiera Mella', 'Tomás Vidal'].map((n) => <Avatar key={n} name={n} />)}
            </AvatarGroup>
            <span className="rounded-pill bg-on-brand/15 px-3 py-1 text-caption font-semibold">12,480 attendees this month</span>
          </div>
        </BentoVisual>
        <Feature>
          <FeatureIcon><UsersRound /></FeatureIcon>
          <FeatureTitle>Know your audience</FeatureTitle>
          <FeatureDescription>Attendee lists, history and contact for your next event.</FeatureDescription>
        </Feature>
      </BentoCard>
    </BentoGrid>
  );
}

export function BentoSection() {
  return (
    <DocsSection
      id="bento"
      eyebrow="Marketing"
      title="Bento"
      description="A grid of cards of different widths, each with a picture on top and a Feature under it: the most visual way to show what a product does. Six columns from 1024 px; give each card a span so every row adds up to six. One brand card makes a row stand out. Web only."
      importLine={importFrom('BentoGrid, BentoCard, BentoVisual')}
    >
      <Showcase stacked>
        <DemoBento />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'span', type: '2 | 3 | 4 | 6', default: '2', description: 'On <BentoCard>: columns out of 6 from 1024 px. Two columns from 640 px; a span of 6 takes both there too.' },
          { name: 'rowSpan', type: '1 | 2', default: '1', description: 'On <BentoCard>: rows it takes from 1024 px, for a tall card beside two short ones.' },
          { name: 'tone', type: "'surface' | 'muted' | 'brand'", default: "'surface'", description: 'On <BentoCard>: white with a soft shadow, the gray fill, or the brand gradient (the Feature inside switches to on-brand colors).' },
          { name: 'BentoVisual', type: 'component', default: '—', description: 'The picture on top, centered and at least 208 px tall. It grows with the row and clips what overflows, so a screenshot can bleed off the edge.' },
        ]}
      />
      <CodeBlock
        code={`
<BentoGrid>
  <BentoCard span={4}>
    <BentoVisual>
      <BrowserFrame className="translate-y-6"><img src="/dashboard.png" alt="" /></BrowserFrame>
    </BentoVisual>
    <Feature>
      <FeatureIcon><BarChart3 /></FeatureIcon>
      <FeatureTitle>Live sales</FeatureTitle>
      <FeatureDescription>Revenue, tickets sold and check-ins by the minute.</FeatureDescription>
    </Feature>
  </BentoCard>
  <BentoCard span={2} tone="brand">…</BentoCard>
</BentoGrid>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Logo cloud ───────────────────────── */

export function DemoLogos() {
  return (
    <LogoCloud title="Promoters, clubs and venues that sell with Encore" className="w-full">
      <LogoCloudItem><Sparkles aria-hidden /> Aurora</LogoCloudItem>
      <LogoCloudItem><Zap aria-hidden /> SATELLITE</LogoCloudItem>
      <LogoCloudItem>Wave Fest</LogoCloudItem>
      <LogoCloudItem><Ticket aria-hidden /> South Hall</LogoCloudItem>
      <LogoCloudItem>Cordillera</LogoCloudItem>
      <LogoCloudItem><Moon aria-hidden /> Nocturne</LogoCloudItem>
    </LogoCloud>
  );
}

export function LogoCloudSection() {
  return (
    <DocsSection
      id="logo-cloud"
      eyebrow="Marketing"
      title="LogoCloud"
      description="The logos of customers or partners in a row, under a short line. They’re gray and a little faded so they don’t compete with the page, and take their color back on hover. A list named by its title. Web only."
      importLine={importFrom('LogoCloud, LogoCloudItem')}
    >
      <Showcase stacked>
        <DemoLogos />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'title', type: 'ReactNode', default: '—', description: 'On <LogoCloud>: the line over the logos; it names the list for screen readers.' },
          { name: 'columns', type: '4 | 5 | 6', default: '6', description: 'On <LogoCloud>: logos per row on wide screens; two on phones.' },
          { name: 'LogoCloudItem', type: 'component', default: '—', description: 'One logo, at most 32 px tall: an <img> or <svg> with alt text, or a wordmark in text.' },
        ]}
      />
      <CodeBlock
        code={`
<LogoCloud title="Trusted by venues across the country">
  <LogoCloudItem><img src="/logos/aurora.svg" alt="Aurora" /></LogoCloudItem>
  <LogoCloudItem><img src="/logos/satellite.svg" alt="Satellite" /></LogoCloudItem>
</LogoCloud>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Stats ───────────────────────── */

export function StatsSection() {
  return (
    <DocsSection
      id="stats"
      eyebrow="Marketing"
      title="Stats"
      description="A few big numbers that back up a claim. The numbers take the brand gradient; the panel variant puts them in white cells with hairlines between them. A description list, so screen readers read each label with its number. Web only."
      importLine={importFrom('Stats, Stat')}
    >
      <Showcase stacked>
        <DemoRow label='variant="panel" (default)'>
          <Stats className="w-full">
            <Stat value="250K" label="Tickets issued" />
            <Stat value="1,200" label="Events published" />
            <Stat value="3 s" label="To check a ticket" />
            <Stat value="99.9 %" label="Uptime in peak season" />
          </Stats>
        </DemoRow>
        <DemoRow label='variant="plain", three columns, with a description, on a brand Section'>
          <Section tone="brand" spacing="sm" width={false} className="w-full rounded-card px-8">
            <Stats variant="plain" columns={3}>
              <Stat value="−85 %" label="Time in line" description="Average across 40 venues" />
              <Stat value="+32 %" label="Repeat buyers" description="In their second event" />
              <Stat value="10 min" label="To publish an event" description="From sign-up" />
            </Stats>
          </Section>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'panel' | 'plain'", default: "'panel'", description: 'On <Stats>: white cells in a rounded panel with hairlines between them, or only the numbers on whatever is behind.' },
          { name: 'columns', type: '2 | 3 | 4', default: '4', description: 'On <Stats>: columns from 1024 px; two on narrower screens.' },
          { name: 'value', type: 'ReactNode', default: '—', description: 'On <Stat>: the number as it should read: “250K”, “99.9 %”, “3 s”.' },
          { name: 'label', type: 'ReactNode', default: '—', description: 'On <Stat>: what it counts, under the number.' },
          { name: 'description', type: 'ReactNode', default: '—', description: 'On <Stat>: a smaller line under the label.' },
          { name: 'gradient', type: 'boolean', default: 'true', description: 'On <Stat>: paints the number with the brand gradient. On a brand surface the number is on-brand instead.' },
        ]}
      />
      <CodeBlock
        code={`
<Stats>
  <Stat value="250K" label="Tickets issued" />
  <Stat value="1,200" label="Events published" />
  <Stat value="3 s" label="To check a ticket" />
  <Stat value="99.9 %" label="Uptime in peak season" />
</Stats>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Steps ───────────────────────── */

export function StepsSection() {
  return (
    <DocsSection
      id="steps"
      eyebrow="Marketing"
      title="Steps"
      description="How something works, in a few numbered steps: side by side from 768 px with a line joining them, one under another on phones. An ordered list; each step shows its number on the corner of its icon. Web only."
      importLine={importFrom('Steps, Step')}
    >
      <Showcase stacked>
        <Steps className="w-full">
          <Step icon={<CalendarPlus />} title="Create your event">Date, venue, ticket types and capacity. Your page is ready to share.</Step>
          <Step icon={<Ticket />} title="Sell online">Buyers pay in seconds and get their QR by email and in the app.</Step>
          <Step icon={<QrCode />} title="Scan at the door">Your staff checks tickets with the scanner app. No lines, no paper.</Step>
        </Steps>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'icon', type: 'ReactNode', default: '—', description: 'On <Step>: the icon in the raised circle. Its number goes on the corner.' },
          { name: 'title', type: 'ReactNode', default: '—', description: 'On <Step>: the step’s name, an <h3>. The children are its description.' },
        ]}
      />
      <CodeBlock
        code={`
<Steps>
  <Step icon={<CalendarPlus />} title="Create your event">Date, venue and ticket types.</Step>
  <Step icon={<Ticket />} title="Sell online">Buyers get their QR at once.</Step>
  <Step icon={<QrCode />} title="Scan at the door">Your staff checks tickets on their phones.</Step>
</Steps>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Testimonial ───────────────────────── */

export function DemoTestimonials() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-3">
      <Testimonial variant="featured" className="lg:row-span-2">
        <TestimonialQuote>We went from 40-minute lines to people walking straight in. The live dashboard changed how we produce.</TestimonialQuote>
        <TestimonialMetric value="−85 %" label="time in line at the door" />
        <TestimonialAuthor name="Valentina Rojas" subtitle="Director, Aurora Productions" />
      </Testimonial>
      {[
        { q: 'I published the event in ten minutes and sold half the venue on the first day.', n: 'Matías Contreras', r: 'Satellite Club' },
        { q: 'Showing the final price with the fee included took our complaints to zero.', n: 'Fernanda Díaz', r: 'South Hall' },
        { q: 'Offline scanning saved us at a venue with no signal.', n: 'Ignacio Muñoz', r: 'Wave Fest' },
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

export function TestimonialSection() {
  return (
    <DocsSection
      id="testimonial"
      eyebrow="Marketing"
      title="Testimonial and Rating"
      description="What a customer said, in a card: a Rating, the quote, and the author with their photo or initials. The featured variant leads a grid on the brand gradient, with a larger quote and a TestimonialMetric for the result they got. Rating is a read-only score in stars that fills fractions. Web only."
      importLine={importFrom('Testimonial, TestimonialQuote, TestimonialMetric, TestimonialAuthor, Rating')}
    >
      <Showcase stacked>
        <DemoTestimonials />
        <DemoRow label="Rating: sizes, a fraction, and showValue">
          <Rating value={5} size="sm" />
          <Rating value={4.5} />
          <Rating value={3.7} size="lg" showValue />
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'variant', type: "'default' | 'featured'", default: "'default'", description: 'On <Testimonial>: a white card, or the brand gradient with a larger quote and a quotation mark behind, for the one that leads.' },
          { name: 'TestimonialQuote', type: 'component', default: '—', description: 'The quote, in a <blockquote>. Curly quotation marks are added around it.' },
          { name: 'TestimonialMetric', type: 'component', default: '—', description: 'A result as a big number with a line: value and label.' },
          { name: 'name', type: 'string', default: '—', description: 'On <TestimonialAuthor>: who said it. Their initials show when there’s no photo.' },
          { name: 'subtitle', type: 'ReactNode', default: '—', description: 'On <TestimonialAuthor>: their role and company, under the name.' },
          { name: 'src', type: 'string', default: '—', description: 'On <TestimonialAuthor>: their photo.' },
          { name: 'value', type: 'number', default: '—', description: 'On <Rating>: the score from 0 to max. Fractions fill part of a star.' },
          { name: 'max', type: 'number', default: '5', description: 'On <Rating>: the number of stars.' },
          { name: 'showValue', type: 'boolean', default: 'false', description: 'On <Rating>: the number after the stars.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <Rating>: stars of 14, 16 or 20 px.' },
          { name: 'label', type: 'string', default: '"{value} out of {max}"', description: 'On <Rating>: what screen readers hear, as one image. Translate it here.' },
        ]}
      />
      <CodeBlock
        code={`
<Testimonial variant="featured">
  <TestimonialQuote>We went from 40-minute lines to people walking straight in.</TestimonialQuote>
  <TestimonialMetric value="−85 %" label="time in line at the door" />
  <TestimonialAuthor name="Valentina Rojas" subtitle="Director, Aurora Productions" src="/valentina.jpg" />
</Testimonial>

<Testimonial>
  <Rating value={5} size="sm" />
  <TestimonialQuote>I sold half the venue on the first day.</TestimonialQuote>
  <TestimonialAuthor name="Matías Contreras" subtitle="Satellite Club" />
</Testimonial>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Pricing ───────────────────────── */

export function DemoPricing() {
  return (
    <PricingGrid className="w-full">
      <PricingCard>
        <PricingName>Free events</PricingName>
        <PricingDescription>For events with free entry.</PricingDescription>
        <PricingPrice unit="always">$0</PricingPrice>
        <Button size="lg" variant="secondary" block>Publish an event</Button>
        <PricingFeatures>
          <PricingFeature>Unlimited QR tickets</PricingFeature>
          <PricingFeature>Event page</PricingFeature>
          <PricingFeature>Scanner app</PricingFeature>
          <PricingFeature included={false}>Online payments</PricingFeature>
        </PricingFeatures>
      </PricingCard>
      <PricingCard featured>
        <PricingName badge="Most popular">Paid events</PricingName>
        <PricingDescription>Everything you need to sell.</PricingDescription>
        <PricingPrice unit="per ticket" note="Fee included in the final price">8 %</PricingPrice>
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
        <Button size="lg" variant="secondary" block>Talk to sales</Button>
        <PricingFeatures>
          <PricingFeature>Everything in Paid</PricingFeature>
          <PricingFeature>Several accounts and roles</PricingFeature>
          <PricingFeature>Priority support on event day</PricingFeature>
        </PricingFeatures>
      </PricingCard>
    </PricingGrid>
  );
}

export function PricingSection() {
  return (
    <DocsSection
      id="pricing"
      eyebrow="Marketing"
      title="PricingCard"
      description="One plan per card: its name, who it’s for, the price, the button and what it includes. The featured card is dark in light mode too, so the Button and Badge in it take their dark colors, and it has a brand ring and glow and stands a little taller. PricingGrid lines the cards up. Web only."
      importLine={importFrom('PricingGrid, PricingCard, PricingName, PricingDescription, PricingPrice, PricingFeatures, PricingFeature')}
    >
      <Showcase stacked className="py-6">
        <DemoPricing />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'columns', type: '2 | 3 | 4', default: '3', description: 'On <PricingGrid>: plans side by side on wide screens.' },
          { name: 'featured', type: 'boolean', default: 'false', description: 'On <PricingCard>: the plan to choose. Dark in both modes, with a brand ring and glow, a little taller from 1024 px.' },
          { name: 'badge', type: 'ReactNode', default: '—', description: 'On <PricingName>: a pill in the brand gradient beside the name (“Most popular”).' },
          { name: 'unit', type: 'ReactNode', default: '—', description: 'On <PricingPrice>: after the amount, smaller: “/ month”, “per ticket”.' },
          { name: 'note', type: 'ReactNode', default: '—', description: 'On <PricingPrice>: a line under it: “Billed yearly”, “Fees included”.' },
          { name: 'included', type: 'boolean', default: 'true', description: 'On <PricingFeature>: false shows a dash, muted, and tells screen readers it’s not included.' },
          { name: 'notIncludedLabel', type: 'string', default: '"Not included:"', description: 'On <PricingFeature>: what screen readers hear before a feature that isn’t included. Translate it here.' },
        ]}
      />
      <CodeBlock
        code={`
<PricingGrid>
  <PricingCard featured>
    <PricingName badge="Most popular">Paid events</PricingName>
    <PricingDescription>Everything you need to sell.</PricingDescription>
    <PricingPrice unit="per ticket" note="Fee included in the final price">8 %</PricingPrice>
    <Button size="lg" block>Start selling</Button>
    <PricingFeatures>
      <PricingFeature>Online payments</PricingFeature>
      <PricingFeature included={false}>Custom domain</PricingFeature>
    </PricingFeatures>
  </PricingCard>
  …
</PricingGrid>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── CTA banner ───────────────────────── */

export function DemoCta({ tone = 'brand' }: { tone?: 'brand' | 'dark' | 'muted' }) {
  return (
    <CtaBanner tone={tone} className="w-full">
      <CtaBannerContent>
        <SectionTitle>Your next event starts here</SectionTitle>
        <SectionDescription>Create your account, publish your event and start selling today. No card, no contract.</SectionDescription>
        <HeroActions>
          <Button size="lg" variant={tone === 'brand' ? 'surface' : 'primary'}>Create an event <ArrowRight /></Button>
          <Button size="lg" variant="ghost" className={tone === 'brand' ? 'text-on-brand hover:bg-on-brand/10' : undefined}>Talk to sales</Button>
        </HeroActions>
      </CtaBannerContent>
      {tone === 'brand' && (
        <CtaBannerVisual>
          <PhoneFrame className="mx-auto -mb-40 rotate-6"><DemoTicket /></PhoneFrame>
        </CtaBannerVisual>
      )}
    </CtaBanner>
  );
}

export function CtaBannerSection() {
  return (
    <DocsSection
      id="cta-banner"
      eyebrow="Marketing"
      title="CtaBanner"
      description="The last push of a page: a big rounded panel with a title, a line and the actions, and a picture beside them from 1024 px. Write the text with SectionTitle and SectionDescription; on the brand tone they switch to on-brand colors, and surface Buttons read best. Web only."
      importLine={importFrom('CtaBanner, CtaBannerContent, CtaBannerVisual')}
    >
      <Showcase stacked>
        <DemoRow label='tone="brand" (default), with a CtaBannerVisual'>
          <DemoCta />
        </DemoRow>
        <DemoRow label='tone="dark" and tone="muted", text only'>
          <div className="flex w-full flex-col gap-4">
            <DemoCta tone="dark" />
            <DemoCta tone="muted" />
          </div>
        </DemoRow>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'tone', type: "'brand' | 'dark' | 'muted'", default: "'brand'", description: 'On <CtaBanner>: the brand gradient with a dot pattern, dark in both modes with a brand glow, or the gray fill.' },
          { name: 'CtaBannerContent', type: 'component', default: '—', description: 'The text and the actions. Without a CtaBannerVisual it takes the whole width.' },
          { name: 'CtaBannerVisual', type: 'component', default: '—', description: 'A picture beside the text, hidden from screen readers and below 1024 px.' },
        ]}
      />
      <CodeBlock
        code={`
<Container>
  <CtaBanner>
    <CtaBannerContent>
      <SectionTitle>Your next event starts here</SectionTitle>
      <SectionDescription>Create your account and start selling today.</SectionDescription>
      <HeroActions>
        <Button size="lg" variant="surface">Create an event</Button>
      </HeroActions>
    </CtaBannerContent>
    <CtaBannerVisual>
      <PhoneFrame>…</PhoneFrame>
    </CtaBannerVisual>
  </CtaBanner>
</Container>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Footer ───────────────────────── */

export function DemoWordmark() {
  return (
    <span className="flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight text-ink">
      <span className="inline-flex size-8 items-center justify-center rounded-item bg-brand-gradient text-on-brand shadow-soft">
        <Ticket className="size-4.5" aria-hidden />
      </span>
      Encore
    </span>
  );
}

export function DemoFooter({ className }: { className?: string }) {
  return (
    <Footer className={className}>
      <FooterBrand>
        <DemoWordmark />
        <p>The simplest way to sell tickets and run the door at your events.</p>
        <form className="flex w-full flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
          <span className="text-label font-semibold">News for organizers</span>
          <div className="flex gap-2">
            <Input type="email" size="sm" aria-label="Email" placeholder="you@email.com" className="min-w-0 flex-1 bg-surface shadow-soft hover:bg-surface" />
            <Button size="sm" type="submit">Subscribe</Button>
          </div>
        </form>
      </FooterBrand>
      <FooterColumns>
        <FooterColumn title="Product">
          <FooterLink href="#footer">Ticketing</FooterLink>
          <FooterLink href="#footer">Scanner app</FooterLink>
          <FooterLink href="#footer">Pricing</FooterLink>
        </FooterColumn>
        <FooterColumn title="Organizers">
          <FooterLink href="#footer">Create an event</FooterLink>
          <FooterLink href="#footer">Guides</FooterLink>
          <FooterLink href="#footer">Customers</FooterLink>
        </FooterColumn>
        <FooterColumn title="Attendees">
          <FooterLink href="#footer">My tickets</FooterLink>
          <FooterLink href="#footer">Get the app</FooterLink>
          <FooterLink href="#footer">Help</FooterLink>
        </FooterColumn>
        <FooterColumn title="Legal">
          <FooterLink href="#footer">Terms</FooterLink>
          <FooterLink href="#footer">Privacy</FooterLink>
          <FooterLink href="#footer">Cookies</FooterLink>
        </FooterColumn>
      </FooterColumns>
      <FooterBottom>
        <span>© 2026 Encore Events</span>
        <span>Made with SolidUI</span>
      </FooterBottom>
    </Footer>
  );
}

export function FooterSection() {
  return (
    <DocsSection
      id="footer"
      eyebrow="Marketing"
      title="Footer"
      description="The bottom of a site: the brand with a line on the left (a newsletter form fits there too), columns of links on the right, and a bottom row for the copyright and the legal links. Each column is a nav named by its title. Columns stack two by two on phones. Web only."
      importLine={importFrom('Footer, FooterBrand, FooterColumns, FooterColumn, FooterLink, FooterBottom')}
    >
      <Showcase stacked>
        <DemoFooter className="w-full rounded-card" />
      </Showcase>
      <PropsTable
        rows={[
          { name: 'FooterBrand', type: 'component', default: '—', description: 'The left column: the logo, a <p> about the product, and anything else (a form, social links).' },
          { name: 'FooterColumns', type: 'component', default: '—', description: 'The link columns: two on phones, up to four side by side from 640 px.' },
          { name: 'title', type: 'ReactNode', default: '—', description: 'On <FooterColumn>: the column’s heading, which names its <nav>. Each child goes in its own <li>.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'On <FooterLink>: renders your router’s Link with the link’s styles.' },
          { name: 'FooterBottom', type: 'component', default: '—', description: 'The last row above a hairline, across the whole footer: copyright on one end, links on the other.' },
        ]}
      />
      <CodeBlock
        code={`
<Footer>
  <FooterBrand>
    <Logo />
    <p>The simplest way to sell tickets and run the door.</p>
  </FooterBrand>
  <FooterColumns>
    <FooterColumn title="Product">
      <FooterLink asChild><Link href="/pricing">Pricing</Link></FooterLink>
    </FooterColumn>
  </FooterColumns>
  <FooterBottom>
    <span>© 2026 Encore Events</span>
  </FooterBottom>
</Footer>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Device frames ───────────────────────── */

export function DeviceFramesSection() {
  return (
    <DocsSection
      id="device-frames"
      eyebrow="Marketing"
      title="BrowserFrame and PhoneFrame"
      description="Frames for pictures of the product: a browser window with three dots and the address, and a phone with its bezel and camera island. Put a screenshot in them, or live SolidUI components, which follow the theme and stay sharp. Web only."
      importLine={importFrom('BrowserFrame, PhoneFrame')}
    >
      <Showcase stacked>
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.6fr_1fr]">
          <BrowserFrame url="encore.events/events/summer-festival">
            <div className="flex flex-col">
              <div className="relative h-32 bg-brand-gradient">
                <span className="absolute bottom-3 left-4 rounded-pill bg-surface/90 px-2.5 py-1 text-micro font-bold text-ink">Music · Outdoors</span>
              </div>
              <div className="flex flex-col gap-1 p-4">
                <span className="font-heading text-heading font-bold">Summer Festival</span>
                <span className="flex flex-wrap gap-x-3 text-caption font-medium text-ink-2">
                  <span className="flex items-center gap-1"><CalendarDays className="size-3.5" aria-hidden /> Jan 16, 2027</span>
                  <span className="flex items-center gap-1"><MapPin className="size-3.5" aria-hidden /> Central Park</span>
                </span>
              </div>
            </div>
          </BrowserFrame>
          <PhoneFrame className="mx-auto"><DemoTicket /></PhoneFrame>
        </div>
      </Showcase>
      <PropsTable
        rows={[
          { name: 'url', type: 'string', default: '—', description: 'On <BrowserFrame>: the address in the bar. Leave it out for an empty bar.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <PhoneFrame>: a width of 192, 224 or 256 px; the height follows the content. Leave 36 px at the top of the screen for the camera island.' },
        ]}
      />
      <CodeBlock
        code={`
<BrowserFrame url="encore.events/dashboard">
  <img src="/dashboard.png" alt="The sales dashboard" />
</BrowserFrame>

<PhoneFrame size="lg">
  <img src="/ticket.png" alt="A ticket with its QR code" />
</PhoneFrame>
`}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Pattern: landing page ───────────────────────── */

export function LandingPattern() {
  return (
    <DocsSection
      id="landing-page"
      eyebrow="Patterns"
      title="Landing page"
      description={
        <>
          The marketing components together, top to bottom: a Navbar, a Hero, a LogoCloud, a Bento, Stats, Steps, a Split, Testimonials,
          pricing, questions in an Accordion, a CtaBanner and a Footer. Open the{' '}
          <a href="/examples/landing" className="font-semibold text-brand-ink underline-offset-4 hover:underline">full-page example</a>{' '}
          to see it at its real size, with a brand switcher.
        </>
      }
    >
      <div className="flex">
        <Button asChild size="lg">
          <a href="/examples/landing">
            Open the landing page <ArrowRight />
          </a>
        </Button>
      </div>
      <CodeBlock
        code={`
<Navbar>…</Navbar>
<main>
  <Hero>…</Hero>
  <LogoCloud title="…">…</LogoCloud>
  <Section id="product">
    <SectionHeader>…</SectionHeader>
    <BentoGrid className="mt-14">…</BentoGrid>
  </Section>
  <Section spacing="sm"><Stats>…</Stats></Section>
  <Section>
    <SectionHeader>…</SectionHeader>
    <Steps className="mt-14">…</Steps>
  </Section>
  <Section tone="panel">
    <Split>…</Split>
  </Section>
  <Section tone="dark">
    <SectionHeader>…</SectionHeader>
    <PricingGrid className="mt-14">…</PricingGrid>
  </Section>
  <Section>
    <Split>
      <SectionHeader align="start">…</SectionHeader>
      <Accordion type="single" collapsible>…</Accordion>
    </Split>
  </Section>
  <Container><CtaBanner>…</CtaBanner></Container>
</main>
<Footer>…</Footer>
`}
      />
    </DocsSection>
  );
}

