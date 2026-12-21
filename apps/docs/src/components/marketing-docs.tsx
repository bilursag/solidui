'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button, cn } from '@bilursag/solidui-react';
import { CodeInline } from './code';
import { CodeBlock } from './docs/code-block';
import { PropsTable, Section as DocsSection, Subsection, type PropRow } from './parts';
import { BlockPreview, BlockThumb } from './marketing/block-preview';
import { useScheme } from './preview';

const importFrom = (names: string) => `import { ${names} } from '@bilursag/solidui-react'`;

/** Under the previews: the import, the props and, when it helps, how the parts go together. */
function Api({ importLine, rows, code, children }: { importLine: string; rows: PropRow[]; code?: string; children?: React.ReactNode }) {
  return (
    <Subsection title="API reference">
      <CodeInline code={importLine} />
      {children}
      <PropsTable rows={rows} />
      {code && <CodeBlock title="Composition" code={code} />}
    </Subsection>
  );
}

/* ───────────────────────── Overview ───────────────────────── */

const gallery = [
  { slug: 'hero', block: 'hero-split', label: 'Hero', text: 'The first screen: title, actions and the product.' },
  { slug: 'section', block: 'section-tones', label: 'Section', text: 'Bands, tones, headers and the container.' },
  { slug: 'feature', block: 'feature-split', label: 'Feature and Split', text: 'What it does, in a grid or beside a picture.' },
  { slug: 'bento', block: 'bento', label: 'Bento', text: 'Cards of different widths with live visuals.' },
  { slug: 'logo-cloud', block: 'logo-cloud', label: 'LogoCloud', text: 'Customer logos, quiet and monochrome.' },
  { slug: 'stats', block: 'stats-panel', label: 'Stats', text: 'A few numbers that back up a claim.' },
  { slug: 'steps', block: 'steps', label: 'Steps', text: 'How it works, in numbered steps.' },
  { slug: 'testimonial', block: 'testimonials', label: 'Testimonial', text: 'Quotes, authors and a rating.' },
  { slug: 'pricing', block: 'pricing', label: 'PricingCard', text: 'Plans side by side, one recommended.' },
  { slug: 'cta-banner', block: 'cta-brand', label: 'CtaBanner', text: 'The last push of the page.' },
  { slug: 'footer', block: 'footer', label: 'Footer', text: 'Brand, link columns and the fine print.' },
  { slug: 'device-frames', block: 'device-frames', label: 'Device frames', text: 'A browser and a phone around the product.' },
];

export function MarketingOverview() {
  const scheme = useScheme();
  return (
    <DocsSection
      id="marketing"
      eyebrow="Marketing"
      title="Marketing sections"
      description="Twelve blocks for the public pages of a product: heroes, features, pricing, testimonials and footers. They share the theme and the colors with the rest of SolidUI, with their own editorial type, small radii and hairlines. Web only."
    >
      <Link
        href="/examples/landing"
        className="group sui-marketing grid overflow-hidden rounded-mk-xl border border-mk-line bg-surface font-marketing transition-colors duration-(--sui-dur-fast) ease-mk hover:border-mk-line-strong focus-visible:focus-ring md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
      >
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="flex flex-col gap-3">
            <span className="text-mk-eyebrow text-brand-ink">Full example</span>
            <span className="text-mk-h3 text-ink">Encore, a landing page for selling tickets</span>
            <span className="text-mk-body text-ink-2">Every block on one page, at full size, with a brand switcher and dark mode.</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
            Open the landing page <ArrowRight className="size-4 transition-transform duration-(--sui-dur-fast) ease-mk group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
        <BlockThumb id="hero-centered" scheme={scheme} className="border-t border-mk-line md:border-l md:border-t-0" />
      </Link>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/docs/${g.slug}`}
              className="group sui-marketing flex h-full flex-col overflow-hidden rounded-mk-xl border border-mk-line bg-surface font-marketing transition-colors duration-(--sui-dur-fast) ease-mk hover:border-mk-line-strong focus-visible:focus-ring"
            >
              <BlockThumb id={g.block} scheme={scheme} className="border-b border-mk-line" />
              <span className="flex flex-col gap-1 p-4">
                <span className="flex items-center justify-between text-mk-title text-ink">
                  {g.label}
                  <ArrowUpRight className="size-4 text-ink-3 transition-colors group-hover:text-ink" aria-hidden />
                </span>
                <span className="text-mk-small text-ink-2">{g.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Subsection title="How Marketing differs from the core">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['Type', 'Geist, a fluid scale from 64 px displays to 13 px eyebrows, tight tracking, weights 400–600.'],
            ['Shape', 'Radii of 6, 8, 12 and 16 px. Buttons are 8 px rectangles; pills stay for tags and avatars.'],
            ['Surfaces', 'Hairline borders from the ink color and almost no shadow. The brand color is flat, gradients optional.'],
            ['Scope', 'Each block sets .sui-marketing, which remaps the core variables: a Button inside a Hero takes the look.'],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 rounded-card bg-surface p-5 shadow-soft">
              <span className="text-label font-semibold text-ink">{k}</span>
              <span className="text-body-sm font-medium text-ink-2">{v}</span>
            </div>
          ))}
        </div>
        <CodeBlock
          title="Bring your own components into the look"
          code={`
// Every marketing component sets the scope on itself. For the rest
// of a marketing page (the Navbar, your own blocks), add the class:
<Navbar className="sui-marketing">…</Navbar>

/* Another family? Override the token (Geist ships with styles.css). */
:root { --sui-font-marketing: "Inter Variable", system-ui, sans-serif; }
`}
        />
      </Subsection>
    </DocsSection>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export function HeroSection() {
  return (
    <DocsSection
      id="hero"
      eyebrow="Marketing"
      title="Hero"
      description="The first screen of a landing page: an announcement, the title, a line, the actions and a picture of the product, split or centered."
    >
      <BlockPreview
        id="hero-split"
        title='layout="split" · a BrowserFrame with a PhoneFrame'
        code={`
<Hero>
  <HeroContent>
    <Announcement tag="New" asChild>
      <Link href="/blog/offline">Offline scanning for your staff</Link>
    </Announcement>
    <HeroTitle>Sell tickets. Fill your venue.</HeroTitle>
    <HeroDescription>Event pages, QR tickets and a door app that works offline.</HeroDescription>
    <HeroActions>
      <Button size="lg">Start selling <ArrowRight /></Button>
      <Button size="lg" variant="surface">Book a demo</Button>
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
      <BlockPreview
        id="hero-centered"
        title='layout="centered" · backdrop="grid" · a display title'
        code={`
<Hero layout="centered" backdrop="grid">
  <HeroContent>
    <Announcement tag="Beta" href="/seat-maps">Seat maps are here</Announcement>
    <HeroTitle className="text-mk-display">
      Every seat, <GradientText>sold.</GradientText>
    </HeroTitle>
    <HeroDescription>Pricing by zone, live capacity and a checkout that takes ten seconds.</HeroDescription>
    <HeroActions>
      <Button size="lg">Start selling</Button>
      <Button size="lg" variant="ghost">Talk to sales <ArrowRight /></Button>
    </HeroActions>
  </HeroContent>
  <HeroVisual>…</HeroVisual>
</Hero>
`}
      />
      <Api
        importLine={importFrom('Hero, HeroContent, HeroTitle, HeroDescription, HeroActions, HeroVisual, Announcement')}
        rows={[
          { name: 'layout', type: "'split' | 'centered'", default: "'split'", description: 'On <Hero>: the text on the left and the HeroVisual on the right (stacked below 1024 px), or everything centered with the visual underneath.' },
          { name: 'backdrop', type: "'dots' | 'grid' | 'none' | false", default: "'dots'", description: 'On <Hero>: the hairline pattern behind it, fading out from the top, with a faint brand light. none keeps only the light; false removes both.' },
          { name: 'HeroContent', type: 'component', default: '—', description: 'The text column. It rises in when the page loads (not with reduced motion).' },
          { name: 'HeroTitle', type: 'component', default: '—', description: 'The page’s <h1>: 36 px on phones up to 56 px, semibold, balanced over its lines. text-mk-display makes it 64 px. asChild renders your own element.' },
          { name: 'HeroDescription', type: 'component', default: '—', description: 'A sentence or two on what the product does, in the lead size, at most 576 px wide.' },
          { name: 'HeroActions', type: 'component', default: '—', description: 'The buttons, in a row that wraps. size="lg" Buttons fit best: a primary one and a surface or ghost one.' },
          { name: 'HeroVisual', type: 'component', default: '—', description: 'The picture: a BrowserFrame, a PhoneFrame, an image. Position overlapping pieces inside it with absolute classes.' },
          { name: 'Announcement', type: 'component', default: '—', description: 'A compact link to news with a hairline border, a tinted tag and an arrow that moves on hover. tag sets the word; asChild renders your router’s Link.' },
        ]}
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
      description="The frame of a marketing page: bands with a tone and room above and below, a header with an eyebrow, a title and a line, and an optional backdrop."
    >
      <BlockPreview
        id="section-tones"
        title='Tones: canvas, panel, brand and dark'
        code={`
<Section id="features" tone="panel">
  <SectionHeader>
    <Eyebrow>Everything in one place</Eyebrow>
    <SectionTitle>From the first sale to the last scan</SectionTitle>
    <SectionDescription>Tools so buyers pay in seconds and your staff has a calm night.</SectionDescription>
  </SectionHeader>
  <FeatureList className="mt-14">…</FeatureList>
</Section>
`}
      />
      <BlockPreview
        id="section-start"
        title='SectionHeader align="start" over a grid Backdrop'
        initialHeight={420}
        code={`
<Section>
  <Backdrop pattern="grid" glow={false} />
  <SectionHeader align="start">
    <Eyebrow>Pricing</Eyebrow>
    <SectionTitle>No monthly fee. You pay when you sell.</SectionTitle>
    <SectionDescription>Publishing is free. A service fee applies only to paid tickets.</SectionDescription>
  </SectionHeader>
</Section>
`}
      />
      <Api
        importLine={importFrom('Section, SectionHeader, SectionTitle, SectionDescription, Eyebrow, GradientText, Container, Backdrop')}
        rows={[
          { name: 'tone', type: "'canvas' | 'panel' | 'brand' | 'dark'", default: "'canvas'", description: 'On <Section>: the page color, a step darker with hairlines, the brand color with on-brand text, or dark in light and dark mode alike (the tokens switch to dark inside, so every component follows).' },
          { name: 'spacing', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'On <Section>: room above and below. sm is 48–80 px, md 64–112 px, lg 80–128 px, growing with the screen.' },
          { name: 'width', type: "'narrow' | 'default' | 'wide' | false", default: "'default'", description: 'On <Section> and <Container>: 768, 1280 or 1440 px at most. false on Section leaves the content full width.' },
          { name: 'align', type: "'center' | 'start'", default: "'center'", description: 'On <SectionHeader>: centered over the section, or lined up with its left edge (beside a picture, in a Split).' },
          { name: 'SectionTitle', type: 'component', default: '—', description: 'An <h2> of 28 to 40 px that follows the section’s width (a size container), semibold and tightly set. asChild renders an <h1> or your own element.' },
          { name: 'Eyebrow', type: 'component', default: '—', description: 'A short label over a title, in the brand’s text color.' },
          { name: 'GradientText', type: 'component', default: '—', description: 'Paints its text with the brand gradient. Optional: keep it to a few words, once a page. On a brand surface it takes the on-brand color.' },
          { name: 'pattern', type: "'dots' | 'grid' | 'none'", default: "'dots'", description: 'On <Backdrop>: the hairline pattern, fading out from the top. It fills its parent, which needs relative isolate (Section and Hero have both).' },
          { name: 'glow', type: 'boolean', default: 'true', description: 'On <Backdrop>: a faint brand-colored light at the top.' },
        ]}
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
      description="What the product does: a small icon, a title and a line, in a grid of up to four columns, or beside a picture with Split."
    >
      <BlockPreview
        id="feature-grid"
        title="FeatureList, three columns (default)"
        code={`
<FeatureList>
  <Feature>
    <FeatureIcon><QrCode /></FeatureIcon>
    <FeatureTitle>QR tickets</FeatureTitle>
    <FeatureDescription>Every ticket is unique and checked in a second, even offline.</FeatureDescription>
  </Feature>
  …
</FeatureList>
`}
      />
      <BlockPreview
        id="feature-split"
        title='Split, with inline Features and a phone on a stage'
        code={`
<Split>
  <div className="flex flex-col gap-10">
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
  <PhoneFrame size="lg">…</PhoneFrame>
</Split>
`}
      />
      <Api
        importLine={importFrom('Feature, FeatureIcon, FeatureTitle, FeatureDescription, FeatureList, Split')}
        rows={[
          { name: 'layout', type: "'stacked' | 'inline'", default: "'stacked'", description: 'On <Feature>: the icon above the text, or beside it. Inline, wrap the title and the description in a <div>.' },
          { name: 'FeatureIcon', type: 'component', default: '—', description: 'A 16 px icon in a 32 px square with a hairline border, in the brand’s text color. On a brand surface it turns translucent white. Hidden from screen readers.' },
          { name: 'FeatureTitle', type: 'component', default: '—', description: 'An <h3> of 18 px, or 16 px when inline.' },
          { name: 'FeatureDescription', type: 'component', default: '—', description: 'A line or two in the secondary text color.' },
          { name: 'columns', type: '1 | 2 | 3 | 4', default: '3', description: 'On <FeatureList>: columns on wide screens; they drop to 2 and then 1. Each child goes in its own <li>.' },
          { name: 'reverse', type: 'boolean', default: 'false', description: 'On <Split>: the second child (the picture) on the left from 1024 px. On phones the order stays as written.' },
        ]}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Bento ───────────────────────── */

export function BentoSection() {
  return (
    <DocsSection
      id="bento"
      eyebrow="Marketing"
      title="Bento"
      description="Cards of different widths, each with a live picture on a quiet stage and a Feature under it. Six columns from 1024 px; spans add up to six per row."
    >
      <BlockPreview
        id="bento"
        title="Spans 4 + 2 and 3 + 3, one brand card"
        code={`
<BentoGrid>
  <BentoCard span={4}>
    <BentoVisual className="items-end">
      <BrowserFrame className="rounded-b-none"><img src="/dashboard.png" alt="" /></BrowserFrame>
    </BentoVisual>
    <Feature>
      <FeatureTitle>Live sales</FeatureTitle>
      <FeatureDescription>Revenue, tickets and check-ins by the minute.</FeatureDescription>
    </Feature>
  </BentoCard>
  <BentoCard span={2}>…</BentoCard>
  <BentoCard span={3}>…</BentoCard>
  <BentoCard span={3} tone="brand">…</BentoCard>
</BentoGrid>
`}
      />
      <Api
        importLine={importFrom('BentoGrid, BentoCard, BentoVisual')}
        rows={[
          { name: 'span', type: '2 | 3 | 4 | 6', default: '2', description: 'On <BentoCard>: columns out of 6 from 1024 px. Two columns from 640 px; a span of 6 takes both there too.' },
          { name: 'rowSpan', type: '1 | 2', default: '1', description: 'On <BentoCard>: rows it takes from 1024 px, for a tall card beside two short ones.' },
          { name: 'tone', type: "'surface' | 'muted' | 'brand'", default: "'surface'", description: 'On <BentoCard>: white with a hairline border, a step darker, or the brand color (the Feature inside switches to on-brand colors).' },
          { name: 'BentoVisual', type: 'component', default: '—', description: 'The picture on top, on a quiet stage with a hairline under it, at least 224 px tall. It grows with the row and clips what overflows, so a screenshot can bleed off its edge.' },
        ]}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Logo cloud ───────────────────────── */

export function LogoCloudSection() {
  return (
    <DocsSection
      id="logo-cloud"
      eyebrow="Marketing"
      title="LogoCloud"
      description="Customer or partner logos in a row under a short line, monochrome and quiet until hovered. Use logos you have permission to show."
    >
      <BlockPreview
        id="logo-cloud"
        title="Six wordmarks (fictional brands)"
        initialHeight={260}
        code={`
<LogoCloud title="Trusted by venues across the country">
  <LogoCloudItem><img src="/logos/aurora.svg" alt="Aurora" /></LogoCloudItem>
  <LogoCloudItem><img src="/logos/satellite.svg" alt="Satellite" /></LogoCloudItem>
</LogoCloud>
`}
      />
      <Api
        importLine={importFrom('LogoCloud, LogoCloudItem')}
        rows={[
          { name: 'title', type: 'ReactNode', default: '—', description: 'On <LogoCloud>: the line over the logos; it names the list for screen readers.' },
          { name: 'columns', type: '4 | 5 | 6', default: '6', description: 'On <LogoCloud>: logos per row on wide screens; two on phones.' },
          { name: 'LogoCloudItem', type: 'component', default: '—', description: 'One logo, at most 28 px tall: an <img> or <svg> with alt text, or a wordmark in text. Gray until hovered.' },
        ]}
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
      description="A few numbers that back up a claim, in tabular figures: in a panel split by hairlines, or under a hairline each. A description list for screen readers."
    >
      <BlockPreview
        id="stats-panel"
        title='variant="panel" (default)'
        initialHeight={260}
        code={`
<Stats>
  <Stat value="$0" label="To publish an event" />
  <Stat value="< 1 s" label="To check a ticket" />
  <Stat value="3 taps" label="To buy on a phone" />
  <Stat value="24/7" label="Live sales dashboard" />
</Stats>
`}
      />
      <BlockPreview
        id="stats-plain"
        title='variant="plain", three columns, on a brand Section'
        initialHeight={280}
        code={`
<Section tone="brand" spacing="sm">
  <Stats variant="plain" columns={3}>
    <Stat value="−85%" label="Time in line" description="Across the venues in the pilot" />
    …
  </Stats>
</Section>
`}
      />
      <Api
        importLine={importFrom('Stats, Stat')}
        rows={[
          { name: 'variant', type: "'panel' | 'plain'", default: "'panel'", description: 'On <Stats>: white cells in a bordered panel with hairlines between them, or each number under a hairline on whatever is behind.' },
          { name: 'columns', type: '2 | 3 | 4', default: '4', description: 'On <Stats>: columns from 1024 px; two on narrower screens.' },
          { name: 'value', type: 'ReactNode', default: '—', description: 'On <Stat>: the number as it should read: “250K”, “99.9%”, “3 s”. Tabular figures, so columns line up.' },
          { name: 'label', type: 'ReactNode', default: '—', description: 'On <Stat>: what it counts, under the number.' },
          { name: 'description', type: 'ReactNode', default: '—', description: 'On <Stat>: a smaller line under the label.' },
          { name: 'gradient', type: 'boolean', default: 'false', description: 'On <Stat>: paints the number with the brand gradient, for one highlight. On a brand surface the number stays on-brand.' },
        ]}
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
      description="How something works, in numbered steps hanging from a hairline: side by side from 768 px, one under another on phones. An ordered list."
    >
      <BlockPreview
        id="steps"
        title="Three steps under a left-aligned header"
        code={`
<Steps>
  <Step icon={<CalendarPlus />} title="Create your event">Date, venue and ticket types.</Step>
  <Step icon={<Ticket />} title="Sell online">Buyers get their QR at once.</Step>
  <Step icon={<QrCode />} title="Scan at the door">Your staff checks tickets on their phones.</Step>
</Steps>
`}
      />
      <Api
        importLine={importFrom('Steps, Step')}
        rows={[
          { name: 'icon', type: 'ReactNode', default: '—', description: 'On <Step>: a small icon in a hairline square; the step’s number (01, 02…) sits across from it.' },
          { name: 'title', type: 'ReactNode', default: '—', description: 'On <Step>: the step’s name, an <h3>. The children are its description.' },
        ]}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Testimonial ───────────────────────── */

export function TestimonialSection() {
  return (
    <DocsSection
      id="testimonial"
      eyebrow="Marketing"
      title="Testimonial and Rating"
      description="What customers said: the quote first, the author under it, an optional rating. One featured testimonial leads on the brand color with the result they got."
    >
      <BlockPreview
        id="testimonials"
        title='One variant="featured" and four default (fictional people)'
        code={`
<Testimonial variant="featured">
  <TestimonialQuote>We went from 40-minute lines to people walking straight in.</TestimonialQuote>
  <TestimonialMetric value="−85%" label="time in line at the door" />
  <TestimonialAuthor name="Valentina Rojas" subtitle="Director, Aurora Productions" src="/valentina.jpg" />
</Testimonial>

<Testimonial>
  <Rating value={5} size="sm" />
  <TestimonialQuote>I sold half the venue on the first day.</TestimonialQuote>
  <TestimonialAuthor name="Matías Contreras" subtitle="Satellite Club" />
</Testimonial>
`}
      />
      <BlockPreview
        id="rating"
        title="Rating: sizes, a fraction and showValue"
        initialHeight={180}
        defaultViewport="tablet"
        code={`
<Rating value={5} size="sm" />
<Rating value={4.5} />
<Rating value={3.7} size="lg" showValue />
`}
      />
      <Api
        importLine={importFrom('Testimonial, TestimonialQuote, TestimonialMetric, TestimonialAuthor, Rating')}
        rows={[
          { name: 'variant', type: "'default' | 'featured'", default: "'default'", description: 'On <Testimonial>: a white card with a hairline border, or the brand color with a larger quote, for the one that leads.' },
          { name: 'TestimonialQuote', type: 'component', default: '—', description: 'The quote, in a <blockquote>. Curly quotation marks are added around it.' },
          { name: 'TestimonialMetric', type: 'component', default: '—', description: 'A result as a large number with a line: value and label.' },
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
    </DocsSection>
  );
}

/* ───────────────────────── Pricing ───────────────────────── */

export function PricingSection() {
  return (
    <DocsSection
      id="pricing"
      eyebrow="Marketing"
      title="PricingCard"
      description="Plans side by side, the same height so prices, buttons and lists line up. The recommended one is dark in both modes with a brand ring."
    >
      <BlockPreview
        id="pricing"
        title="Three plans, the middle one featured"
        code={`
<PricingGrid>
  <PricingCard featured>
    <PricingName badge="Recommended">Paid events</PricingName>
    <PricingDescription>Everything you need to sell.</PricingDescription>
    <PricingPrice unit="per ticket" note="Included in the price buyers see">8%</PricingPrice>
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
      <Api
        importLine={importFrom('PricingGrid, PricingCard, PricingName, PricingDescription, PricingPrice, PricingFeatures, PricingFeature')}
        rows={[
          { name: 'columns', type: '2 | 3 | 4', default: '3', description: 'On <PricingGrid>: plans side by side on wide screens.' },
          { name: 'featured', type: 'boolean', default: 'false', description: 'On <PricingCard>: the plan to choose. Dark in both modes, so the Button and Badge in it take their dark colors, with a brand ring.' },
          { name: 'badge', type: 'ReactNode', default: '—', description: 'On <PricingName>: a small tinted tag beside the name (“Recommended”).' },
          { name: 'unit', type: 'ReactNode', default: '—', description: 'On <PricingPrice>: after the amount, smaller: “/ month”, “per ticket”.' },
          { name: 'note', type: 'ReactNode', default: '—', description: 'On <PricingPrice>: a line under it: “Billed yearly”, “Fees included”.' },
          { name: 'included', type: 'boolean', default: 'true', description: 'On <PricingFeature>: false shows a dash in the secondary color, and tells screen readers it’s not included.' },
          { name: 'notIncludedLabel', type: 'string', default: '"Not included:"', description: 'On <PricingFeature>: what screen readers hear before a feature that isn’t included. Translate it here.' },
        ]}
      />
    </DocsSection>
  );
}

/* ───────────────────────── CTA banner ───────────────────────── */

export function CtaBannerSection() {
  return (
    <DocsSection
      id="cta-banner"
      eyebrow="Marketing"
      title="CtaBanner"
      description="The last push of a page: a panel with a title, a line and the actions, and a picture beside them from 1024 px. Brand, dark or muted."
    >
      <BlockPreview
        id="cta-brand"
        title='tone="brand" (default), with a CtaBannerVisual'
        initialHeight={420}
        code={`
<Container>
  <CtaBanner>
    <CtaBannerContent>
      <SectionTitle>Your next event starts here</SectionTitle>
      <SectionDescription>Publish today and sell in minutes.</SectionDescription>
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
      <BlockPreview id="cta-dark" title='tone="dark", text only' initialHeight={380} code={`<CtaBanner tone="dark">…</CtaBanner>`} />
      <BlockPreview id="cta-muted" title='tone="muted", text only' initialHeight={380} code={`<CtaBanner tone="muted">…</CtaBanner>`} />
      <Api
        importLine={importFrom('CtaBanner, CtaBannerContent, CtaBannerVisual')}
        rows={[
          { name: 'tone', type: "'brand' | 'dark' | 'muted'", default: "'brand'", description: 'On <CtaBanner>: the brand color, dark in both modes, or a step darker than the page. A faint grid fades in on the right of the first two.' },
          { name: 'CtaBannerContent', type: 'component', default: '—', description: 'The text and the actions. Without a CtaBannerVisual it takes the whole width.' },
          { name: 'CtaBannerVisual', type: 'component', default: '—', description: 'A picture beside the text, hidden from screen readers and below 1024 px.' },
        ]}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Footer ───────────────────────── */

export function FooterSection() {
  return (
    <DocsSection
      id="footer"
      eyebrow="Marketing"
      title="Footer"
      description="The bottom of a site: the brand and a line, columns of links, and a row for the copyright, above hairlines. Each column is a nav named by its title."
    >
      <BlockPreview
        id="footer"
        title="Brand with a newsletter form, four columns"
        initialHeight={420}
        code={`
<Footer>
  <FooterBrand>
    <Logo />
    <p>Sell tickets and run the door at your events, from one place.</p>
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
      <Api
        importLine={importFrom('Footer, FooterBrand, FooterColumns, FooterColumn, FooterLink, FooterBottom')}
        rows={[
          { name: 'FooterBrand', type: 'component', default: '—', description: 'The left column: the logo, a <p> about the product, and anything else (a form, social links).' },
          { name: 'FooterColumns', type: 'component', default: '—', description: 'The link columns: two on phones, up to four side by side from 640 px.' },
          { name: 'title', type: 'ReactNode', default: '—', description: 'On <FooterColumn>: the column’s heading, which names its <nav>. Each child goes in its own <li>.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'On <FooterLink>: renders your router’s Link with the link’s styles (14 px, secondary until hovered).' },
          { name: 'FooterBottom', type: 'component', default: '—', description: 'The last row above a hairline, across the whole footer: copyright on one end, links on the other.' },
        ]}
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
      description="Frames for pictures of the product: a browser window with Safari's compact toolbar, and a phone in a current phone's proportions (1 : 2.06 body, 9 : 19.5 screen) that keeps its shape whatever it shows. Screenshots or live components."
    >
      <BlockPreview
        id="device-frames"
        title="A BrowserFrame and two PhoneFrames with live screens"
        code={`
<BrowserFrame url="encore.events/dashboard">
  <img src="/dashboard.png" alt="The sales dashboard" />
</BrowserFrame>

<PhoneFrame size="lg">
  <img src="/ticket.png" alt="A ticket with its QR code" />
</PhoneFrame>

// A live screen: fill the height and keep clear of the island and the indicator.
<PhoneFrame size="lg">
  <div className="flex h-full flex-col pt-(--sui-phone-safe-top) pb-(--sui-phone-safe-bottom)">
    …
    <Button className="mt-auto">Buy 2 tickets</Button>
  </div>
</PhoneFrame>
`}
      />
      <Api
        importLine={importFrom('BrowserFrame, PhoneFrame')}
        rows={[
          { name: 'url', type: 'string', default: '—', description: 'On <BrowserFrame>: the address in the bar. Leave it out for an empty bar.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'On <PhoneFrame>: a width of 192, 224 or 256 px. The height is always 2.06 times the width, and a width set with className keeps the proportions; content longer than the screen is cut off. An <img> fills the screen from the top.' },
          { name: '--sui-phone-safe-top / -bottom', type: 'CSS length', default: '—', description: 'Set by the PhoneFrame screen: the space the island and the home indicator take (59 and 34 pt on the real phone). Use pt-(--sui-phone-safe-top) and pb-(--sui-phone-safe-bottom) on a live screen.' },
        ]}
      />
    </DocsSection>
  );
}

/* ───────────────────────── Pattern: landing page ───────────────────────── */

export function LandingPattern() {
  const scheme = useScheme();
  return (
    <DocsSection
      id="landing-page"
      eyebrow="Patterns"
      title="Landing page"
      description="The marketing components together, top to bottom, on a fictional ticketing product. Open it at full size, with a brand switcher and dark mode."
    >
      <Link
        href="/examples/landing"
        className={cn(
          'group sui-marketing relative block overflow-hidden rounded-mk-xl border border-mk-line bg-surface',
          'transition-colors duration-(--sui-dur-fast) ease-mk hover:border-mk-line-strong focus-visible:focus-ring',
        )}
        aria-label="Open the landing page example"
      >
        <BlockThumb id="hero-centered" scheme={scheme} />
      </Link>
      <div className="flex">
        <Button asChild size="lg">
          <a href="/examples/landing">
            Open the landing page <ArrowRight />
          </a>
        </Button>
      </div>
      <CodeBlock
        title="Structure"
        code={`
<Navbar className="sui-marketing">…</Navbar>
<main>
  <Hero layout="centered">…</Hero>
  <Section spacing="sm"><LogoCloud title="…">…</LogoCloud></Section>
  <Section id="product">
    <SectionHeader align="start">…</SectionHeader>
    <BentoGrid className="mt-14">…</BentoGrid>
  </Section>
  <Section tone="panel">
    <Split>…</Split>
    <Split reverse>…</Split>
  </Section>
  <Section>
    <SectionHeader align="start">…</SectionHeader>
    <Steps className="mt-14">…</Steps>
    <Stats variant="plain" className="mt-20">…</Stats>
  </Section>
  <Section><SectionHeader>…</SectionHeader>…testimonials…</Section>
  <Section id="pricing" tone="dark">
    <SectionHeader>…</SectionHeader>
    <PricingGrid className="mt-14">…</PricingGrid>
  </Section>
  <Section id="faq">
    <Split>
      <SectionHeader align="start">…</SectionHeader>
      <Accordion type="single" collapsible>…</Accordion>
    </Split>
  </Section>
  <Section spacing="sm"><CtaBanner>…</CtaBanner></Section>
</main>
<Footer>…</Footer>
`}
      />
    </DocsSection>
  );
}
