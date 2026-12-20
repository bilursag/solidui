'use client';

import * as React from 'react';
import { CheckCheck, Plus } from 'lucide-react';
import {
  Badge, Button, Card, Checkbox, Input, Progress, SegmentedControl, SegmentedControlItem, Switch, cn,
} from '@bilursag/solidui-react';
import type { ColorScheme } from '@bilursag/solidui-tokens';
import { Themed } from '../preview';
import { useDemoBrand } from './demo-brand';
import { ContrastSummary, ThemePalette } from './theme-palette';

type Task = { id: number; label: string; done: boolean };

const initialTasks: Task[] = [
  { id: 1, label: 'Write the launch brief', done: true },
  { id: 2, label: 'Review the new pricing', done: false },
  { id: 3, label: 'Schedule the announcement', done: false },
];
const MAX_TASKS = 4;

interface Project {
  tasks: Task[];
  toggle: (id: number, done: boolean) => void;
  add: (label: string) => void;
  completeAll: () => void;
  notify: boolean;
  setNotify: (on: boolean) => void;
  draft: string;
  setDraft: (v: string) => void;
}

/** One state for both schemes: a change in the light example shows in the dark one. */
function useProject(): Project {
  const [tasks, setTasks] = React.useState(initialTasks);
  const [notify, setNotify] = React.useState(true);
  // A task ready to add, so the primary button shows in the brand color.
  const [draft, setDraft] = React.useState('Prepare the demo');
  return {
    tasks,
    toggle: (id, done) => setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done } : t))),
    add: (label) => setTasks((ts) => (ts.length >= MAX_TASKS ? ts : [...ts, { id: Date.now(), label, done: false }])),
    completeAll: () => setTasks((ts) => ts.map((t) => ({ ...t, done: true }))),
    notify,
    setNotify,
    draft,
    setDraft,
  };
}

/**
 * A small project screen in core components: brand fill and the text on it
 * (the workspace mark, the button), tint (the status), selected states (the
 * checkboxes, the switch), focus, a disabled button, canvas and surface.
 */
function ProjectExample({ project, scheme }: { project: Project; scheme: ColorScheme }) {
  const { tasks, toggle, add, completeAll, notify, setNotify, draft, setDraft } = project;
  const done = tasks.filter((t) => t.done).length;
  const full = tasks.length >= MAX_TASKS;
  const id = React.useId();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = draft.trim();
    if (!label || full) return;
    add(label);
    setDraft('');
  };

  return (
    <div role="group" aria-label={`${scheme === 'light' ? 'Light' : 'Dark'} example`} className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-item bg-brand font-heading text-body font-bold text-on-brand transition-colors duration-200 motion-reduce:transition-none"
        >
          N
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-body-sm font-semibold text-ink">Northwind</span>
          <span className="truncate text-caption font-medium text-ink-2">Workspace</span>
        </div>
        <Button variant="secondary" size="xs" className="shrink-0" onClick={completeAll} disabled={done === tasks.length}>
          <CheckCheck /> Mark all done
        </Button>
      </div>

      <Card padding="sm" className="gap-4">
        <div className="flex items-start justify-between gap-3">
          <p className="min-w-0 truncate text-heading font-semibold text-ink">Spring launch</p>
          {done === tasks.length ? <Badge variant="success">Ready</Badge> : <Badge variant="brand">In progress</Badge>}
        </div>
        <Progress
          value={done}
          max={tasks.length}
          size="sm"
          label="Tasks"
          showValue
          formatValue={(v, max) => `${v} of ${max}`}
        />
        <ul className="flex flex-col gap-2.5" aria-label="Tasks">
          {tasks.map((t) => (
            <li key={t.id}>
              <label className="flex cursor-pointer items-center gap-3 text-body-sm font-medium text-ink">
                <Checkbox size="sm" checked={t.done} onCheckedChange={(c) => toggle(t.id, c === true)} />
                <span className={cn('min-w-0 truncate', t.done && 'text-ink-2 line-through decoration-ink-3')}>{t.label}</span>
              </label>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="flex gap-2">
          <Input
            size="sm"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={full ? 'The list is full' : 'Add a task'}
            aria-label="New task"
            disabled={full}
            className="min-w-0 flex-1"
          />
          <Button type="submit" size="sm" disabled={!draft.trim() || full}>
            <Plus /> Add
          </Button>
        </form>
      </Card>

      <div className="flex items-center justify-between gap-3 px-1">
        <label htmlFor={`${id}-notify`} className="text-body-sm font-medium text-ink">
          Notify the team
        </label>
        <Switch id={`${id}-notify`} size="sm" checked={notify} onCheckedChange={setNotify} />
      </div>
    </div>
  );
}

const schemes: ColorScheme[] = ['light', 'dark'];

/**
 * The example in light and dark, side by side from 768 px, each painted with
 * the chosen brand's own tokens for that scheme whatever the page's scheme
 * (the scheme class and the inline variables are set on the area itself).
 * Below 768 px one at a time, with a Light / Dark switch.
 */
export function ThemeComparison({ mode, onModeChange }: { mode: ColorScheme; onModeChange: (m: ColorScheme) => void }) {
  const { theme } = useDemoBrand();
  const project = useProject();
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-mk-line px-4 py-3 md:hidden">
        <span className="text-mk-small text-ink-2">Preview</span>
        <SegmentedControl size="sm" value={mode} onValueChange={(v) => onModeChange(v as ColorScheme)} aria-label="Preview scheme">
          <SegmentedControlItem value="light">Light</SegmentedControlItem>
          <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="grid md:grid-cols-2">
        {schemes.map((s) => (
          <Themed
            key={s}
            theme={theme}
            scheme={s}
            className={cn(
              // sui-core sits on the themed area itself: the inline variables
              // (shadows included) then win over the copies sui-core restores.
              'sui-core flex min-w-0 flex-col gap-4 p-4 sm:p-6',
              s === 'light' ? '[color-scheme:light]' : '[color-scheme:dark]',
              s !== mode && 'max-md:hidden',
            )}
          >
            <span className="hidden font-marketing text-mk-small text-ink-2 md:block">{s === 'light' ? 'Light' : 'Dark'}</span>
            <ProjectExample project={project} scheme={s} />
          </Themed>
        ))}
      </div>
    </div>
  );
}

/**
 * The right side of the theme section: the example in both schemes, then the
 * tokens and the contrast count, in one hairline frame. On a phone the
 * Light / Dark switch also picks which row of tokens shows.
 */
export function ThemePreviewStage() {
  const [mode, setMode] = React.useState<ColorScheme>('light');
  return (
    <div className="min-w-0 overflow-hidden rounded-mk-xl border border-mk-line bg-surface">
      <ThemeComparison mode={mode} onModeChange={setMode} />
      <div className="flex flex-col gap-5 border-t border-mk-line p-4 sm:p-6">
        <ThemePalette mode={mode} />
        <ContrastSummary />
      </div>
    </div>
  );
}
