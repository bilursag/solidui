'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import {
  ArrowLeft, ArrowRight, BellRing, CalendarPlus, Check, Gauge, Moon, QrCode, ShieldCheck, Smartphone, Sun, Ticket, UsersRound, WifiOff,
} from 'lucide-react';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Announcement, Button, Eyebrow, Feature, FeatureDescription, FeatureIcon,
  FeatureList, FeatureTitle, Hero, HeroActions, HeroContent, HeroDescription, HeroTitle, HeroVisual, Navbar, NavbarActions,
  NavbarBrand, NavbarLinks, NavbarMenu, NavItem, PhoneFrame, Section, SectionDescription, SectionHeader, SectionTitle,
  SegmentedControl, SegmentedControlItem, Split, Stat, Stats, Step, Steps,
} from '@bilursag/solidui-react';
import { createTheme, themeVars } from '@bilursag/solidui-tokens';
import {
  DemoBento, DemoCta, DemoEventPage, DemoFooter, DemoHeroWide, DemoLogos, DemoPricing, DemoScanApp, DemoTestimonials, DemoToast,
  DemoWordmark,
} from './marketing/demos';
import { Stage } from './marketing/blocks';
import { useScheme } from './preview';
import { brandKeys, brands, type BrandKey } from './marketing/brands';

/* Brand switcher: the theme's variables go on <html>, so the menu drawer (in a portal) takes them too. */
function useBrand(key: BrandKey) {
  const { resolvedTheme } = useTheme();
  React.useEffect(() => {
    const vars = themeVars(createTheme({ brand: brands[key].brand }), resolvedTheme === 'dark' ? 'dark' : 'light');
    const root = document.documentElement;
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    return () => {
      for (const k of Object.keys(vars)) root.style.removeProperty(k);
    };
  }, [key, resolvedTheme]);
}

function ExampleBar({ brand, setBrand }: { brand: BrandKey; setBrand: (b: BrandKey) => void }) {
  const { setTheme } = useTheme();
  // null until mounted, so the server and the first client render agree.
  const dark = useScheme() === 'dark';
  return (
    <div className="sui-marketing fixed bottom-4 left-1/2 z-50 flex w-max -translate-x-1/2 items-center gap-1 rounded-mk-lg border border-mk-line bg-surface/90 p-1 font-marketing shadow-mk-lg backdrop-blur-md">
      <Button asChild variant="ghost" size="icon-sm" aria-label="Back to the docs">
        <a href="/docs/landing-page"><ArrowLeft /></a>
      </Button>
      <SegmentedControl size="sm" value={brand} onValueChange={(v) => setBrand(v as BrandKey)} aria-label="Brand color">
        {brandKeys.map((k) => (
          <SegmentedControlItem key={k} value={k}>{brands[k].label}</SegmentedControlItem>
        ))}
      </SegmentedControl>
      <Button variant="ghost" size="icon-sm" aria-label={dark ? 'Light mode' : 'Dark mode'} onClick={() => setTheme(dark ? 'light' : 'dark')}>
        {dark ? <Sun /> : <Moon />}
      </Button>
    </div>
  );
}

const links = (
  <NavbarLinks aria-label="Main">
    <NavItem href="#product">Product</NavItem>
    <NavItem href="#organizers">Organizers</NavItem>
    <NavItem href="#pricing">Pricing</NavItem>
    <NavItem href="#faq">Help</NavItem>
  </NavbarLinks>
);

const faq = [
  { q: 'How much does it cost?', a: 'Publishing is free. Paid events have a service fee on each ticket, included in the price buyers see.' },
  { q: 'When do I get paid?', a: 'After the event, into your bank account, with a report of every sale.' },
  { q: 'Do I need internet to scan tickets?', a: 'No. The scanner app checks tickets offline and syncs as soon as the signal is back.' },
  { q: 'Can I have several ticket types?', a: 'Yes: General, VIP, Balcony or any you like, each with its own price and capacity.' },
];

const promises = ['No monthly fee', 'Fees shown up front', 'Paid after every event'];

export function LandingExample() {
  const [brand, setBrand] = React.useState<BrandKey>('blue');
  useBrand(brand);

  return (
    <div className="sui-marketing min-h-screen bg-canvas pb-24 font-marketing">
      <Navbar className="border-b border-mk-line">
        <NavbarBrand href="#" aria-label="Encore, home"><DemoWordmark /></NavbarBrand>
        {links}
        <NavbarActions>
          <Button variant="ghost" size="sm" className="max-sm:hidden">Sign in</Button>
          <Button size="sm">Start selling</Button>
        </NavbarActions>
        <NavbarMenu>{links}</NavbarMenu>
      </Navbar>

      <main>
        <Hero layout="centered" backdrop="grid" className="pb-20 sm:pb-28 lg:pb-32">
          <HeroContent>
            <Announcement tag="New" href="#organizers">Offline scanning for your staff</Announcement>
            <HeroTitle className="text-mk-display">
              <span className="inline-block">Sell tickets.</span> <span className="inline-block text-ink-2">Fill your venue.</span>
            </HeroTitle>
            <HeroDescription>
              Event pages, QR tickets and a door app that works offline. Free to publish; you pay only when you sell.
            </HeroDescription>
            <HeroActions>
              <Button size="lg">Start selling <ArrowRight /></Button>
              <Button size="lg" variant="surface">Book a demo</Button>
            </HeroActions>
            <ul className="mt-1 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-mk-small text-ink-2">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-brand-ink" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </HeroContent>
          <HeroVisual className="mt-4">
            <DemoHeroWide />
          </HeroVisual>
        </Hero>

        <Section spacing="sm" className="border-y border-mk-line">
          <DemoLogos />
        </Section>

        <Section id="product">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
            <SectionHeader align="start">
              <Eyebrow>Product</Eyebrow>
              <SectionTitle>From the first sale to the last scan</SectionTitle>
            </SectionHeader>
            <SectionDescription className="lg:pb-1">
              One place to sell, check in and learn from every event, made for the night itself, not for spreadsheets.
            </SectionDescription>
          </div>
          <div className="mt-12 sm:mt-14">
            <DemoBento />
          </div>
        </Section>

        <Section id="organizers" tone="panel">
          <div className="flex flex-col gap-24 lg:gap-32">
            <Split>
              <div className="flex flex-col gap-10">
                <SectionHeader align="start">
                  <Eyebrow>For your audience</Eyebrow>
                  <SectionTitle>An event page that sells</SectionTitle>
                  <SectionDescription>Made for phones, with the final price up front and a checkout that ends before anyone changes their mind.</SectionDescription>
                </SectionHeader>
                <FeatureList columns={1}>
                  <Feature layout="inline">
                    <FeatureIcon><Smartphone /></FeatureIcon>
                    <div>
                      <FeatureTitle>Phone first</FeatureTitle>
                      <FeatureDescription>Most tickets are bought on a phone. The page is built for it.</FeatureDescription>
                    </div>
                  </Feature>
                  <Feature layout="inline">
                    <FeatureIcon><ShieldCheck /></FeatureIcon>
                    <div>
                      <FeatureTitle>Secure payments</FeatureTitle>
                      <FeatureDescription>Protected payments and an instant confirmation by email.</FeatureDescription>
                    </div>
                  </Feature>
                  <Feature layout="inline">
                    <FeatureIcon><BellRing /></FeatureIcon>
                    <div>
                      <FeatureTitle>Reminders</FeatureTitle>
                      <FeatureDescription>Attendees get a reminder before the event, with their QR at hand.</FeatureDescription>
                    </div>
                  </Feature>
                </FeatureList>
              </div>
              <Stage className="bg-canvas">
                <PhoneFrame size="lg"><DemoEventPage /></PhoneFrame>
                <DemoToast title="Order confirmed" body="2 × General · QR sent" className="absolute bottom-8 left-4 hidden sm:flex lg:left-6" />
              </Stage>
            </Split>
            <Split reverse>
              <div className="flex flex-col gap-10">
                <SectionHeader align="start">
                  <Eyebrow>For your staff</Eyebrow>
                  <SectionTitle>The door, under control</SectionTitle>
                  <SectionDescription>The scanner app checks each ticket in a second and flags the ones already used. It keeps working when the signal drops.</SectionDescription>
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
                    <FeatureIcon><Gauge /></FeatureIcon>
                    <div>
                      <FeatureTitle>Live check-ins</FeatureTitle>
                      <FeatureDescription>See how many people are in, by gate and by zone.</FeatureDescription>
                    </div>
                  </Feature>
                </FeatureList>
              </div>
              <Stage className="bg-canvas">
                <PhoneFrame size="lg"><DemoScanApp /></PhoneFrame>
              </Stage>
            </Split>
          </div>
        </Section>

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
          <Stats variant="plain" className="mt-20 sm:mt-24">
            <Stat value="$0" label="To publish an event" />
            <Stat value="< 1 s" label="To check a ticket" />
            <Stat value="3 taps" label="To buy on a phone" />
            <Stat value="8%" label="All-in fee, shown up front" />
          </Stats>
        </Section>

        <Section className="border-t border-mk-line">
          <SectionHeader>
            <Eyebrow>Customers</Eyebrow>
            <SectionTitle>Organizers who never went back</SectionTitle>
            <SectionDescription>Promoters, clubs and festivals that left spreadsheets and paper tickets behind.</SectionDescription>
          </SectionHeader>
          <div className="mt-12 sm:mt-14">
            <DemoTestimonials />
          </div>
        </Section>

        <Section id="pricing" tone="dark">
          <SectionHeader>
            <Eyebrow>Pricing</Eyebrow>
            <SectionTitle>No monthly fee. You pay when you sell.</SectionTitle>
            <SectionDescription>Publishing is free. A service fee applies only to paid tickets, included in the price buyers see.</SectionDescription>
          </SectionHeader>
          <div className="mt-12 sm:mt-14">
            <DemoPricing />
          </div>
        </Section>

        <Section id="faq">
          <Split className="items-start">
            <SectionHeader align="start">
              <Eyebrow>Questions</Eyebrow>
              <SectionTitle>Everything you need to know</SectionTitle>
              <SectionDescription>Can’t find your answer? Write to us and we’ll reply the same day.</SectionDescription>
              <Button variant="surface" className="mt-2 w-fit">Visit the help center</Button>
            </SectionHeader>
            <Accordion type="single" collapsible defaultValue="0">
              {faq.map((f, i) => (
                <AccordionItem key={f.q} value={String(i)}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Split>
        </Section>

        <Section spacing="sm" className="pb-20 sm:pb-24">
          <DemoCta />
        </Section>
      </main>

      <DemoFooter note="Encore is a fictional brand; people, quotes and logos are illustrative." />
      <ExampleBar brand={brand} setBrand={setBrand} />
    </div>
  );
}
