'use client';

/*
 * Every marketing preview of the docs as a real band of a page, rendered alone at
 * /examples/blocks/<id> and shown in the docs inside an iframe: the breakpoints and
 * the fluid type then answer to the chosen viewport, not to the docs column.
 */
import * as React from 'react';
import { ArrowRight, BarChart3, BellRing, CalendarPlus, QrCode, ReceiptText, ShieldCheck, Smartphone, Ticket, UsersRound, WifiOff } from 'lucide-react';
import {
  Announcement, Backdrop, BrowserFrame, Button, Eyebrow, Feature, FeatureDescription, FeatureIcon, FeatureList, FeatureTitle,
  GradientText, Hero, HeroActions, HeroContent, HeroDescription, HeroTitle, HeroVisual, PhoneFrame, Rating, Section,
  SectionDescription, SectionHeader, SectionTitle, Split, Stat, Stats, Step, Steps, cn,
} from '@bilursag/solidui-react';
import {
  DemoBento, DemoCta, DemoDashboard, DemoEventPage, DemoFooter, DemoHeroVisual, DemoHeroWide, DemoLogos, DemoPricing,
  DemoScanApp, DemoStage, DemoTestimonials, DemoTicket,
} from './demos';

const sixFeatures = [
  { icon: <QrCode />, t: 'QR tickets', d: 'Every ticket is unique and checked in a second, even offline.' },
  { icon: <BarChart3 />, t: 'Live sales', d: 'Revenue, tickets sold and check-ins by the minute.' },
  { icon: <ReceiptText />, t: 'The final price', d: 'Fees included and itemized, so nobody drops out at checkout.' },
  { icon: <Smartphone />, t: 'Phone first', d: 'Pages and checkout made for the screen most tickets are bought on.' },
  { icon: <UsersRound />, t: 'Scanner teams', d: 'Invite your staff and choose which gates each one runs.' },
  { icon: <ShieldCheck />, t: 'Secure payments', d: 'Protected payments with an instant confirmation by email.' },
];

export const blocks: Record<string, () => React.ReactNode> = {
  'hero-split': () => (
    <Hero>
      <HeroContent>
        <Announcement tag="New" href="#">Offline scanning for your staff</Announcement>
        <HeroTitle>Sell tickets. Fill your venue.</HeroTitle>
        <HeroDescription>Event pages, QR tickets and a door app that works offline. Free to publish; you pay only when you sell.</HeroDescription>
        <HeroActions>
          <Button size="lg">Start selling <ArrowRight /></Button>
          <Button size="lg" variant="surface">Book a demo</Button>
        </HeroActions>
      </HeroContent>
      <HeroVisual>
        <DemoHeroVisual />
      </HeroVisual>
    </Hero>
  ),
  'hero-centered': () => (
    <Hero layout="centered" backdrop="grid">
      <HeroContent>
        <Announcement tag="Beta" href="#">Seat maps are here</Announcement>
        <HeroTitle className="text-mk-display">
          Every seat, <GradientText>sold.</GradientText>
        </HeroTitle>
        <HeroDescription>Pricing by zone, live capacity and a checkout that takes ten seconds.</HeroDescription>
        <HeroActions>
          <Button size="lg">Start selling</Button>
          <Button size="lg" variant="ghost">Talk to sales <ArrowRight /></Button>
        </HeroActions>
      </HeroContent>
      <HeroVisual>
        <DemoHeroWide />
      </HeroVisual>
    </Hero>
  ),
  'section-tones': () => (
    <>
      {(['canvas', 'panel', 'brand', 'dark'] as const).map((tone) => (
        <Section key={tone} tone={tone} spacing="sm">
          <SectionHeader>
            <Eyebrow>tone=&quot;{tone}&quot;</Eyebrow>
            <SectionTitle>From the first sale to the last scan</SectionTitle>
            <SectionDescription>Tools so buyers pay in seconds and your staff has a calm night.</SectionDescription>
          </SectionHeader>
        </Section>
      ))}
    </>
  ),
  'section-start': () => (
    <Section>
      <Backdrop pattern="grid" glow={false} />
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeader align="start">
          <Eyebrow>Pricing</Eyebrow>
          <SectionTitle>No monthly fee. You pay when you sell.</SectionTitle>
          <SectionDescription>Publishing is free. A service fee applies only to paid tickets, and buyers see it before they pay.</SectionDescription>
        </SectionHeader>
        <div className="flex gap-3">
          <Button size="lg">See pricing</Button>
          <Button size="lg" variant="surface">Compare plans</Button>
        </div>
      </div>
    </Section>
  ),
  'feature-grid': () => (
    <Section>
      <SectionHeader>
        <Eyebrow>Everything in one place</Eyebrow>
        <SectionTitle>Built for the night of the event</SectionTitle>
        <SectionDescription>What organizers need from the first sale to the last scan, and nothing they don’t.</SectionDescription>
      </SectionHeader>
      <FeatureList className="mt-14 sm:mt-16">
        {sixFeatures.map((f) => (
          <Feature key={f.t}>
            <FeatureIcon>{f.icon}</FeatureIcon>
            <FeatureTitle>{f.t}</FeatureTitle>
            <FeatureDescription>{f.d}</FeatureDescription>
          </Feature>
        ))}
      </FeatureList>
    </Section>
  ),
  'feature-split': () => (
    <Section>
      <Split>
        <div className="flex flex-col gap-10">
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
            <Feature layout="inline">
              <FeatureIcon><BellRing /></FeatureIcon>
              <div>
                <FeatureTitle>Alerts at the gate</FeatureTitle>
                <FeatureDescription>A used or refunded ticket is flagged before anyone walks in.</FeatureDescription>
              </div>
            </Feature>
          </FeatureList>
        </div>
        <Stage>
          <PhoneFrame size="lg"><DemoScanApp /></PhoneFrame>
        </Stage>
      </Split>
    </Section>
  ),
  bento: () => (
    <Section>
      <SectionHeader align="start">
        <Eyebrow>Product</Eyebrow>
        <SectionTitle>From the first sale to the last scan</SectionTitle>
        <SectionDescription>Sell, check in and learn from every event in one place.</SectionDescription>
      </SectionHeader>
      <div className="mt-12 sm:mt-14">
        <DemoBento />
      </div>
    </Section>
  ),
  'logo-cloud': () => (
    <Section spacing="sm">
      <DemoLogos />
    </Section>
  ),
  'stats-panel': () => (
    <Section spacing="sm">
      <Stats>
        <Stat value="$0" label="To publish an event" />
        <Stat value="< 1 s" label="To check a ticket" />
        <Stat value="3 taps" label="To buy on a phone" />
        <Stat value="24/7" label="Live sales dashboard" />
      </Stats>
    </Section>
  ),
  'stats-plain': () => (
    <Section tone="brand" spacing="sm">
      <Stats variant="plain" columns={3}>
        <Stat value="−85%" label="Time in line" description="Across the venues in the pilot" />
        <Stat value="+32%" label="Repeat buyers" description="In their second event" />
        <Stat value="10 min" label="To publish an event" description="From sign-up" />
      </Stats>
    </Section>
  ),
  steps: () => (
    <Section>
      <SectionHeader align="start">
        <Eyebrow>How it works</Eyebrow>
        <SectionTitle>Live in three steps</SectionTitle>
        <SectionDescription>No contracts, nothing to install. If you can write a post, you can sell with Encore.</SectionDescription>
      </SectionHeader>
      <Steps className="mt-12 sm:mt-14">
        <Step icon={<CalendarPlus />} title="Create your event">Date, venue, ticket types and capacity. Your page is ready to share.</Step>
        <Step icon={<Ticket />} title="Sell online">Buyers pay in seconds and get their QR by email and in the app.</Step>
        <Step icon={<QrCode />} title="Scan at the door">Your staff checks tickets with the scanner app. No lines, no paper.</Step>
      </Steps>
    </Section>
  ),
  testimonials: () => (
    <Section>
      <SectionHeader>
        <Eyebrow>Customers</Eyebrow>
        <SectionTitle>Organizers who never went back</SectionTitle>
        <SectionDescription>Promoters, clubs and festivals that left spreadsheets and paper tickets behind.</SectionDescription>
      </SectionHeader>
      <div className="mt-12 sm:mt-14">
        <DemoTestimonials />
      </div>
    </Section>
  ),
  rating: () => (
    <Section spacing="sm">
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
        <Rating value={5} size="sm" />
        <Rating value={4.5} />
        <Rating value={3.7} size="lg" showValue />
      </div>
    </Section>
  ),
  pricing: () => (
    <Section tone="panel">
      <SectionHeader>
        <Eyebrow>Pricing</Eyebrow>
        <SectionTitle>No monthly fee. You pay when you sell.</SectionTitle>
        <SectionDescription>Publishing is free. A service fee applies only to paid tickets, included in the price buyers see.</SectionDescription>
      </SectionHeader>
      <div className="mt-12 sm:mt-14">
        <DemoPricing />
      </div>
    </Section>
  ),
  'cta-brand': () => (
    <Section spacing="sm">
      <DemoCta />
    </Section>
  ),
  'cta-dark': () => (
    <Section spacing="sm">
      <DemoCta tone="dark" />
    </Section>
  ),
  'cta-muted': () => (
    <Section spacing="sm">
      <DemoCta tone="muted" />
    </Section>
  ),
  footer: () => <DemoFooter />,
  'device-frames': () => (
    <Section spacing="sm">
      <div className="grid items-center gap-12 lg:grid-cols-[1.6fr_1fr]">
        <BrowserFrame url="encore.events/dashboard">
          <DemoDashboard />
        </BrowserFrame>
        <div className="flex justify-center gap-6">
          <PhoneFrame><DemoEventPage /></PhoneFrame>
          <PhoneFrame className="hidden sm:block"><DemoTicket /></PhoneFrame>
        </div>
      </div>
    </Section>
  ),
  stage: () => (
    <Section spacing="sm">
      <DemoStage className="aspect-[16/7] rounded-mk-xl" />
    </Section>
  ),
};

/** A quiet stage for a phone: a hairline panel with a faint grid behind it. */
export function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative isolate flex items-center justify-center overflow-hidden rounded-mk-xl border border-mk-line bg-mk-subtle px-6 py-12 sm:py-16', className)}>
      <Backdrop pattern="grid" glow={false} />
      {children}
    </div>
  );
}
