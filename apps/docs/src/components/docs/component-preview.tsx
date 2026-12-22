'use client';

import * as React from 'react';
import { ChevronDown, Moon, RotateCcw, Sun } from 'lucide-react';
import { cx } from '@/lib/cx';
import type { Platform } from '@/lib/platform';
import { useScheme } from '@/components/preview';
import { CodePre, CopyButton } from './code-frame';
import { platformStore } from './platform';

/*
 * Previews of components on the docs pages: the Preview / Code tabs, an
 * example's frame, and the frame every playground shares (toolbar, preview-only
 * theme, Reset, copy, the React Native panel and the options). Each component's
 * playground (playgrounds/*.tsx) keeps its own options, the visitor's input and
 * the preview; its code comes from lib/<component>-code.ts. The stage is
 * `sui-core`, so the components show exactly as the library draws them,
 * whatever the page's own (documentation) styles are.
 */

type Tab = 'preview' | 'code';

/** Preview | Code, as tabs: arrow keys move between them, each controls its panel. */
function PreviewTabs({ tab, onChange, ids }: { tab: Tab; onChange: (t: Tab) => void; ids: Record<Tab, { tab: string; panel: string }> }) {
  const refs = React.useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});
  const tabs: Tab[] = ['preview', 'code'];
  return (
    <div
      role="tablist"
      aria-label="View"
      className="flex items-center gap-0.5"
      onKeyDown={(e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        const next: Tab = e.key === 'Home' ? 'preview' : e.key === 'End' ? 'code' : tab === 'preview' ? 'code' : 'preview';
        onChange(next);
        refs.current[next]?.focus();
      }}
    >
      {tabs.map((t) => (
        <button
          key={t}
          ref={(el) => { refs.current[t] = el; }}
          type="button"
          role="tab"
          id={ids[t].tab}
          aria-selected={tab === t}
          aria-controls={ids[t].panel}
          tabIndex={tab === t ? 0 : -1}
          onClick={() => onChange(t)}
          className={cx(
            'h-7 rounded-mk-sm px-2.5 font-marketing text-doc-small font-medium transition-colors focus-visible:focus-ring',
            tab === t ? 'bg-fill text-ink' : 'text-ink-2 hover:text-ink',
          )}
        >
          {t === 'preview' ? 'Preview' : 'Code'}
        </button>
      ))}
    </div>
  );
}

function useTabIds(): Record<Tab, { tab: string; panel: string }> {
  const id = React.useId();
  return {
    preview: { tab: `${id}-preview-tab`, panel: `${id}-preview-panel` },
    code: { tab: `${id}-code-tab`, panel: `${id}-code-panel` },
  };
}

const toolbar = 'flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-mk-line px-2 py-1.5';
const stage = 'sui-core flex flex-wrap items-center justify-center gap-3 bg-canvas text-ink';

/**
 * One example: the components live, or their code, with a copy button that
 * copies exactly that code. Follows the page's theme.
 */
export function ExampleFrame({ code, label, children, className }: { code: string; label: string; children: React.ReactNode; className?: string }) {
  const [tab, setTab] = React.useState<Tab>('preview');
  const ids = useTabIds();
  const text = code.replace(/^\s*\n/, '').trimEnd();
  return (
    <div className="min-w-0 overflow-hidden rounded-mk-md border border-mk-line bg-panel">
      <div className={toolbar}>
        <PreviewTabs tab={tab} onChange={setTab} ids={ids} />
        <CopyButton text={text} label={`Copy the ${label} code`} />
      </div>
      <div role="tabpanel" id={ids.preview.panel} aria-labelledby={ids.preview.tab} hidden={tab !== 'preview'}>
        <div className={cx(stage, 'min-h-28 px-5 py-7 sm:px-8', className)}>{children}</div>
      </div>
      <div role="tabpanel" id={ids.code.panel} aria-labelledby={ids.code.tab} hidden={tab !== 'code'}>
        <CodePre code={text} lang="tsx" label={`${label} code`} />
      </div>
    </div>
  );
}

// ── Playground options ──────────────────────────────────────────────────────

/** A select among a prop's values. */
export function PlaygroundSelect<T extends string>({
  label, value, options, onChange, disabled,
}: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void; disabled?: boolean }) {
  const id = React.useId();
  return (
    <div className={cx('flex flex-col gap-1', disabled && 'opacity-50')}>
      <label htmlFor={id} className="text-doc-caption font-medium text-ink-2">{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value as T)}
          className="h-8 w-full min-w-28 appearance-none rounded-mk-sm border border-mk-line-strong bg-surface pl-2.5 pr-8 font-doc-mono text-doc-caption text-ink focus-visible:focus-ring disabled:cursor-not-allowed"
        >
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-ink-2" />
      </div>
    </div>
  );
}

/** A boolean prop. */
export function PlaygroundCheck({
  label, checked, onChange, disabled,
}: { label: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <label className={cx('flex h-8 cursor-pointer items-center gap-2 self-end text-doc-small text-ink', disabled && 'cursor-not-allowed opacity-50')}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 cursor-pointer accent-(--sui-ink) focus-visible:focus-ring disabled:cursor-not-allowed"
      />
      {label}
    </label>
  );
}

/** The boolean props, side by side, aligned with the selects' boxes. */
export function PlaygroundChecks({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-end gap-x-4">{children}</div>;
}

/**
 * A text prop the visitor writes (a placeholder, a label). It goes into the
 * code through the generator's escaping (lib/jsx.ts), never evaluated.
 */
export function PlaygroundText({
  label, value, onChange, maxLength = 60,
}: { label: string; value: string; onChange: (v: string) => void; maxLength?: number }) {
  const id = React.useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-doc-caption font-medium text-ink-2">{label}</label>
      <input
        id={id}
        type="text"
        value={value}
        maxLength={maxLength}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-48 rounded-mk-sm border border-mk-line-strong bg-surface px-2.5 font-doc-mono text-doc-caption text-ink placeholder:text-ink-3 focus-visible:focus-ring"
      />
    </div>
  );
}

/**
 * Light | Dark for the preview only, independent of the page's theme. Until one
 * is picked the preview follows the page, and so does the selected look (dark:
 * classes), which is right from the first paint.
 */
function PreviewTheme({ value, onChange }: { value: 'light' | 'dark' | null; onChange: (v: 'light' | 'dark') => void }) {
  const page = useScheme();
  const effective = value ?? page;
  const on = 'bg-surface text-ink shadow-[0_0_0_1px_var(--color-mk-line-strong)]';
  const off = 'text-ink-2 hover:text-ink';
  // Until a theme is picked, the selected look follows the page's scheme (dark: classes).
  const follow = {
    light: 'bg-surface text-ink shadow-[0_0_0_1px_var(--color-mk-line-strong)] dark:bg-transparent dark:text-ink-2 dark:shadow-none',
    dark: 'text-ink-2 dark:bg-surface dark:text-ink dark:shadow-[0_0_0_1px_var(--color-mk-line-strong)]',
  };
  const option = (v: 'light' | 'dark', icon: React.ReactNode, name: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={effective === v}
      aria-label={name}
      tabIndex={effective === v || (effective === null && v === 'light') ? 0 : -1}
      onClick={() => onChange(v)}
      className={cx(
        'flex size-7 items-center justify-center rounded-mk-sm transition-colors focus-visible:focus-ring [&_svg]:size-3.5',
        value === null ? follow[v] : value === v ? on : off,
      )}
    >
      {icon}
    </button>
  );
  return (
    <div
      role="radiogroup"
      aria-label="Preview theme"
      className="flex items-center gap-0.5 rounded-mk-sm bg-fill p-0.5"
      onKeyDown={(e) => {
        if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
        e.preventDefault();
        const next = effective === 'dark' ? 'light' : 'dark';
        onChange(next);
        (e.currentTarget.querySelector(`[aria-label="${next === 'dark' ? 'Dark' : 'Light'}"]`) as HTMLElement | null)?.focus();
      }}
    >
      {option('light', <Sun aria-hidden />, 'Light')}
      {option('dark', <Moon aria-hidden />, 'Dark')}
    </div>
  );
}

// ── Playground frame ────────────────────────────────────────────────────────

/**
 * What every playground shares: Preview / Code, the preview's own theme, Reset,
 * copy (the code of the platform selected, read at click time), the React Native
 * panel (no browser preview: a note and the code) and the options below.
 *
 * The playground passes its options' state in: `pristine` says whether they and
 * the visitor's input are at their start, `onReset` puts both back; the frame
 * resets the preview theme itself.
 */
export function Playground({
  name, code, preview, options, pristine, onReset, stageClassName = 'min-h-44 px-5 py-12',
}: {
  /** The component, in labels: "Copy the Button code", "Button options". */
  name: string;
  code: Record<Platform, string>;
  /** The live component (React). */
  preview: React.ReactNode;
  /** The option controls, inside the options fieldset. */
  options: React.ReactNode;
  pristine: boolean;
  onReset: () => void;
  stageClassName?: string;
}) {
  const [scheme, setScheme] = React.useState<'light' | 'dark' | null>(null);
  const [tab, setTab] = React.useState<Tab>('preview');
  const ids = useTabIds();

  return (
    <div className="min-w-0 overflow-hidden rounded-mk-md border border-mk-line bg-panel font-marketing">
      <div className={toolbar}>
        <PreviewTabs tab={tab} onChange={setTab} ids={ids} />
        <div className="flex items-center gap-1">
          <span data-platform-only="react" className={cx(tab !== 'preview' && 'hidden')}>
            <PreviewTheme value={scheme} onChange={setScheme} />
          </span>
          <button
            type="button"
            onClick={() => { onReset(); setScheme(null); }}
            disabled={pristine && scheme === null}
            className="inline-flex h-7 items-center gap-1.5 rounded-mk-sm px-2 text-doc-caption font-medium text-ink-2 transition-colors hover:bg-fill hover:text-ink focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5"
          >
            <RotateCcw aria-hidden />
            <span className="max-sm:sr-only">Reset</span>
          </button>
          <CopyButton text={() => code[platformStore.get()]} label={`Copy the ${name} code`} />
        </div>
      </div>

      <div role="tabpanel" id={ids.preview.panel} aria-labelledby={ids.preview.tab} hidden={tab !== 'preview'}>
        <div data-platform-only="react" className={cx(scheme ?? undefined, stage, stageClassName)}>
          {preview}
        </div>
        <div data-platform-only="native" className="flex min-h-44 flex-col items-center justify-center gap-3 bg-canvas px-6 py-10 text-center">
          <p className="max-w-md text-doc-small text-ink-2">
            React Native renders on iOS and Android, so there is no live preview in the browser. The options below write the React Native code.
          </p>
          <button
            type="button"
            onClick={() => setTab('code')}
            className="inline-flex h-8 items-center rounded-mk-sm border border-mk-line-strong bg-surface px-3 text-doc-small font-medium text-ink transition-colors hover:bg-fill focus-visible:focus-ring"
          >
            Show the code
          </button>
        </div>
      </div>

      <div role="tabpanel" id={ids.code.panel} aria-labelledby={ids.code.tab} hidden={tab !== 'code'}>
        <div data-platform-only="react"><CodePre code={code.react} lang="tsx" label={`${name} code for React`} className="min-h-44" /></div>
        <div data-platform-only="native"><CodePre code={code.native} lang="tsx" label={`${name} code for React Native`} className="min-h-44" /></div>
      </div>

      <fieldset className="flex flex-wrap items-end gap-x-4 gap-y-3 border-t border-mk-line px-4 py-3.5">
        <legend className="sr-only">{name} options</legend>
        {options}
      </fieldset>
    </div>
  );
}
