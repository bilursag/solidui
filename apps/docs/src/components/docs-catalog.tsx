'use client';

import * as React from 'react';
import { Columns2, Square } from 'lucide-react';
import { SegmentedControl, SegmentedControlItem, cn } from '@bilursag/solidui-react';
import { ViewModeContext, type ViewMode } from './parts';
import { InstallSection, ThemingSection } from './guides';
import { ColorsSection, ElevationSection, MotionSection, ShapeSection, TypographySection } from './foundations';
import {
  BadgeSection, ButtonSection, CardSection, CheckoutPattern, InputSection, QuantityStepperSection, SwitchSection, CheckboxSection, RadioGroupSection,
  SegmentedControlSection, TextareaSection, DialogSection, SelectSection, TabsSection, ToastSection,
} from './components';

type NavItem = [id: string, label: string];
const nav: { group: string; items: NavItem[] }[] = [
  { group: 'Getting started', items: [['install', 'Install'], ['theming', 'Theming']] },
  { group: 'Foundations', items: [['colors', 'Colors'], ['typography', 'Typography'], ['shape', 'Radii and heights'], ['elevation', 'Elevation'], ['motion', 'Motion']] },
  { group: 'Components', items: [['button', 'Button'], ['input', 'Input and Field'], ['card', 'Card'], ['badge', 'Badge'], ['quantity-stepper', 'QuantityStepper'], ['switch', 'Switch'], ['checkbox', 'Checkbox'], ['radio-group', 'RadioGroup'], ['segmented-control', 'SegmentedControl'], ['textarea', 'Textarea'], ['dialog', 'Dialog'], ['select', 'Select'], ['tabs', 'Tabs'], ['toast', 'Toast']] },
  { group: 'Patterns', items: [['checkout', 'Checkout']] },
];
const allItems = nav.flatMap((g) => g.items);
const allIds = allItems.map(([id]) => id);

/** The visible section: the last one whose title has passed under the top bar. */
function useActiveSection() {
  const [active, setActive] = React.useState<string>(allIds[0]);
  React.useEffect(() => {
    const onScroll = () => {
      let current: string = allIds[0];
      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      // At the bottom the last section may never reach the top: mark it anyway.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = allIds[allIds.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return active;
}

function ViewModeSwitch({ mode, onChange }: { mode: ViewMode; onChange: (m: ViewMode) => void }) {
  return (
    <SegmentedControl size="sm" value={mode} onValueChange={(v) => onChange(v as ViewMode)} aria-label="Demo view">
      <SegmentedControlItem value="split">
        <Columns2 />
        <span className="sm:hidden">Both</span>
        <span className="hidden sm:inline">Light and dark</span>
      </SegmentedControlItem>
      <SegmentedControlItem value="current">
        <Square />
        <span className="sm:hidden">Current</span>
        <span className="hidden sm:inline">Current theme</span>
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

export function DocsCatalog() {
  const [mode, setMode] = React.useState<ViewMode>('split');
  const active = useActiveSection();
  const sideNav = React.useRef<HTMLDivElement>(null);

  // Keeps the current section's link in view inside the side navigation as the page scrolls.
  React.useEffect(() => {
    const box = sideNav.current;
    const link = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!box || !link) return;
    // The link's position inside the scrolled list.
    const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    const margin = 48;
    if (top < box.scrollTop + margin) box.scrollTo({ top: Math.max(0, top - margin) });
    else if (top + link.offsetHeight > box.scrollTop + box.clientHeight - margin) {
      box.scrollTo({ top: top + link.offsetHeight - box.clientHeight + margin });
    }
  }, [active]);

  // The view preference is remembered in this browser (when storage is available).
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('solidui-docs-view');
      if (saved === 'split' || saved === 'current') setMode(saved);
    } catch {}
  }, []);
  const changeMode = (m: ViewMode) => {
    setMode(m);
    try { localStorage.setItem('solidui-docs-view', m); } catch {}
  };

  return (
    <ViewModeContext.Provider value={mode}>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-8 pt-8 sm:px-6">
        {/* The page's title for screen readers and search engines; the sections carry the visible headings. */}
        <h1 className="sr-only">SolidUI docs: components and tokens for React and React Native</h1>
        {/* ── Controls + mobile navigation ── */}
        <div className="sticky top-16 z-20 -mx-4 flex flex-col gap-3 bg-canvas/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Sections" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 lg:hidden">
            {allItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={cn(
                  'shrink-0 rounded-pill px-3 py-1.5 text-label font-semibold transition-colors',
                  active === id ? 'bg-brand text-on-brand' : 'bg-fill text-ink-2 hover:text-ink',
                )}
              >
                {label}
              </a>
            ))}
          </nav>
          <span className="hidden text-label font-semibold text-ink-2 lg:block">
            {nav.find((g) => g.items.some(([id]) => id === active))?.group} ·{' '}
            <span className="text-ink">{allItems.find(([id]) => id === active)?.[1]}</span>
          </span>
          <ViewModeSwitch mode={mode} onChange={changeMode} />
        </div>

        <div className="grid gap-12 lg:grid-cols-[200px_1fr]">
          {/* ── Side navigation (desktop) ── */}
          <nav aria-label="Sections" className="hidden lg:block">
            {/* Scrolls on its own, so its last links are reachable without scrolling the page to the end. */}
            <div
              ref={sideNav}
              className="sticky top-36 -mx-2 flex max-h-[calc(100dvh-10rem)] flex-col gap-6 overflow-y-auto overscroll-contain px-2 pb-4 [scrollbar-width:thin]"
            >
              {nav.map((g) => (
                <div key={g.group} className="flex flex-col gap-1">
                  <span className="px-3 pb-1 text-caption font-semibold text-ink-2">{g.group}</span>
                  {g.items.map(([id, label]) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      aria-current={active === id ? 'true' : undefined}
                      className={cn(
                        'rounded-item px-3 py-1.5 text-body-sm font-semibold transition-colors',
                        active === id ? 'bg-surface text-brand-ink shadow-soft' : 'text-ink-2 hover:bg-fill hover:text-ink',
                      )}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </nav>

          <main className="flex min-w-0 flex-col gap-20">
            <InstallSection />
            <ThemingSection />
            <ColorsSection />
            <TypographySection />
            <ShapeSection />
            <ElevationSection />
            <MotionSection />
            <ButtonSection />
            <InputSection />
            <CardSection />
            <BadgeSection />
            <QuantityStepperSection />
            <SwitchSection />
            <CheckboxSection />
            <RadioGroupSection />
            <SegmentedControlSection />
            <TextareaSection />
            <DialogSection />
            <SelectSection />
            <TabsSection />
            <ToastSection />
            <CheckoutPattern />
          </main>
        </div>
      </div>
    </ViewModeContext.Provider>
  );
}
