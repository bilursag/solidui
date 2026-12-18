'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { ArrowLeft, ArrowRight, BellRing, Moon, PlayCircle, ShieldCheck, Smartphone, Sun, UsersRound, WifiOff, Gauge } from 'lucide-react';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Announcement, Avatar, AvatarGroup, Button, Container, Eyebrow,
  Feature, FeatureDescription, FeatureIcon, FeatureList, FeatureTitle, GradientText, Hero, HeroActions, HeroContent, HeroDescription,
  HeroTitle, HeroVisual, Navbar, NavbarActions, NavbarBrand, NavbarLinks, NavbarMenu, NavItem, PhoneFrame, Rating, Section,
  SectionDescription, SectionHeader, SectionTitle, SegmentedControl, SegmentedControlItem, Split, Stat, Stats, Step, Steps,
} from '@bilursag/solidui-react';
import { createTheme, DEFAULT_BRAND, themeVars } from '@bilursag/solidui-tokens';
import { CalendarPlus, QrCode, Ticket } from 'lucide-react';
import {
  DemoBento, DemoCta, DemoFooter, DemoHeroVisual, DemoLogos, DemoPricing, DemoTestimonials, DemoTicket, DemoToast, DemoWordmark,
} from './marketing-docs';

/* Brand switcher: the theme's variables go on <html>, so the menu drawer (in a portal) takes them too. */
const brands = {
  blue: { label: 'Blue', brand: { light: '#0053cc', dark: '#1f6bff' } },
  ink: { label: 'SolidUI', brand: DEFAULT_BRAND },
  violet: { label: 'Violet', brand: '#7c3aed' },
} as const;
type BrandKey = keyof typeof brands;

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
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex w-max -translate-x-1/2 items-center gap-1.5 rounded-pill bg-surface/90 p-1.5 shadow-overlay backdrop-blur-md">
      <Button asChild variant="ghost" size="icon-sm" aria-label="Back to the docs">
        <a href="/docs/landing-page"><ArrowLeft /></a>
      </Button>
      <SegmentedControl size="sm" value={brand} onValueChange={(v) => setBrand(v as BrandKey)} aria-label="Brand color">
        {(Object.keys(brands) as BrandKey[]).map((k) => (
          <SegmentedControlItem key={k} value={k}>{brands[k].label}</SegmentedControlItem>
        ))}
      </SegmentedControl>
      <Button variant="secondary" size="icon-sm" aria-label={dark ? 'Light mode' : 'Dark mode'} onClick={() => setTheme(dark ? 'light' : 'dark')}>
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

export function LandingExample() {
  const [brand, setBrand] = React.useState<BrandKey>('blue');
  useBrand(brand);

  return (
    <div className="min-h-screen bg-canvas pb-20">
      <Navbar>
        <NavbarBrand href="#"><DemoWordmark /></NavbarBrand>
        {links}
        <NavbarActions>
          <Button variant="ghost" size="sm" className="max-sm:hidden">Sign in</Button>
          <Button size="sm">Create an event</Button>
        </NavbarActions>
        <NavbarMenu>{links}</NavbarMenu>
      </Navbar>

      <main>
        <Hero>
          <HeroContent>
            <Announcement tag="New" href="#organizers">Offline scanning for your staff</Announcement>
            <HeroTitle>
              Sell tickets. <GradientText>Fill your venue.</GradientText>
            </HeroTitle>
            <HeroDescription>
              Encore is the platform to create events, sell QR tickets and run the door, all from one dashboard. No monthly fees.
            </HeroDescription>
            <HeroActions>
              <Button size="lg">Create an event, free <ArrowRight /></Button>
              <Button size="lg" variant="surface"><PlayCircle /> Watch the demo</Button>
            </HeroActions>
            <div className="flex items-center gap-4 pt-2">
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

        <Section spacing="sm">
          <DemoLogos />
        </Section>

        <Section id="product">
          <SectionHeader>
            <Eyebrow>Everything in one place</Eyebrow>
            <SectionTitle>
              From the sale to the door, <GradientText>without friction</GradientText>
            </SectionTitle>
            <SectionDescription>Tools so buyers pay in seconds and your staff has a calm night.</SectionDescription>
          </SectionHeader>
          <div className="mt-14">
            <DemoBento />
          </div>
        </Section>

        <Section spacing="sm">
          <Stats>
            <Stat value="250K" label="Tickets issued" />
            <Stat value="1,200" label="Events published" />
            <Stat value="3 s" label="To check a ticket" />
            <Stat value="99.9 %" label="Uptime in peak season" />
          </Stats>
        </Section>

        <Section>
          <SectionHeader>
            <Eyebrow>How it works</Eyebrow>
            <SectionTitle>Your event on sale in minutes</SectionTitle>
            <SectionDescription>No contracts, nothing to install. If you can write a post, you can use Encore.</SectionDescription>
          </SectionHeader>
          <Steps className="mt-14">
            <Step icon={<CalendarPlus />} title="Create your event">Date, venue, ticket types and capacity. Your page is ready to share.</Step>
            <Step icon={<Ticket />} title="Sell online">Buyers pay in seconds and get their QR by email and in the app.</Step>
            <Step icon={<QrCode />} title="Scan at the door">Your staff checks tickets with the scanner app. No lines, no paper.</Step>
          </Steps>
        </Section>

        <Section id="organizers" tone="panel">
          <div className="flex flex-col gap-28">
            <Split>
              <div className="flex flex-col gap-8">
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
                      <FeatureDescription>Most tickets are bought on a phone. Yours too.</FeatureDescription>
                    </div>
                  </Feature>
                  <Feature layout="inline">
                    <FeatureIcon><ShieldCheck /></FeatureIcon>
                    <div>
                      <FeatureTitle>Secure payments</FeatureTitle>
                      <FeatureDescription>Protected payments and an instant confirmation.</FeatureDescription>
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
              <div className="relative flex justify-center">
                <PhoneFrame size="lg"><DemoTicket /></PhoneFrame>
                <DemoToast title="Order confirmed" body="Your QR is in your inbox" className="absolute bottom-10 left-0 sm:left-8" />
              </div>
            </Split>
            <Split reverse>
              <div className="flex flex-col gap-8">
                <SectionHeader align="start">
                  <Eyebrow>For your staff</Eyebrow>
                  <SectionTitle>The door, under control</SectionTitle>
                  <SectionDescription>The scanner app checks each ticket in a second and warns when it was used. It works when the signal drops.</SectionDescription>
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
              <div className="relative flex items-center justify-center rounded-panel bg-brand-gradient p-10 shadow-raised sm:p-14">
                <PhoneFrame className="rotate-3"><DemoTicket /></PhoneFrame>
              </div>
            </Split>
          </div>
        </Section>

        <Section>
          <SectionHeader>
            <Eyebrow>Customers</Eyebrow>
            <SectionTitle>Organizers who never went back</SectionTitle>
            <SectionDescription>Independent promoters, clubs and festivals that left spreadsheets and paper tickets behind.</SectionDescription>
          </SectionHeader>
          <div className="mt-14">
            <DemoTestimonials />
          </div>
        </Section>

        <Section id="pricing" tone="dark">
          <SectionHeader>
            <Eyebrow>Pricing</Eyebrow>
            <SectionTitle>
              No monthly fee. <GradientText>You pay when you sell.</GradientText>
            </SectionTitle>
            <SectionDescription>Publishing is free. A service fee applies only to paid tickets, included in the price buyers see.</SectionDescription>
          </SectionHeader>
          <div className="mt-14">
            <DemoPricing />
          </div>
        </Section>

        <Section id="faq">
          <Split className="items-start">
            <SectionHeader align="start">
              <Eyebrow>Questions</Eyebrow>
              <SectionTitle>Everything you need to know</SectionTitle>
              <SectionDescription>Can’t find your answer? Write to us and we’ll reply the same day.</SectionDescription>
              <Button variant="secondary" className="mt-2 w-fit">Visit the help center</Button>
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

        <Container>
          <DemoCta />
        </Container>
      </main>

      <DemoFooter className="mt-28" />
      <ExampleBar brand={brand} setBrand={setBrand} />
    </div>
  );
}
