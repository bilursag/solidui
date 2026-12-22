'use client';

import * as React from 'react';
import { Field, Fieldset, Switch } from '@bilursag/solidui-react';

/* The Switch page's examples that keep state; each mirrors the code shown beside it (app/docs/switch/page.tsx). Local state only. */

const preferences = [
  { key: 'updates', label: 'Product updates', description: 'New features and improvements, once a month.' },
  { key: 'security', label: 'Security notifications', description: 'Sign-ins from new devices and password changes.' },
  { key: 'summary', label: 'Weekly summary', description: 'Your activity, every Monday morning.' },
] as const;

type Key = (typeof preferences)[number]['key'];

export function PreferencesDemo() {
  const [on, setOn] = React.useState<Record<Key, boolean>>({ updates: true, security: true, summary: false });
  const id = React.useId();
  return (
    <Fieldset legend="Notifications" className="w-full max-w-md">
      {preferences.map((p) => (
        <div key={p.key} className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <label htmlFor={`${id}-${p.key}`} className="text-body font-medium text-ink">{p.label}</label>
            <p id={`${id}-${p.key}-hint`} className="text-caption font-medium text-ink-2">{p.description}</p>
          </div>
          <Switch
            id={`${id}-${p.key}`}
            aria-describedby={`${id}-${p.key}-hint`}
            checked={on[p.key]}
            onCheckedChange={(checked) => setOn((prev) => ({ ...prev, [p.key]: checked }))}
          />
        </div>
      ))}
    </Fieldset>
  );
}

export function TaxDemo() {
  const [withTax, setWithTax] = React.useState(false);
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Field label="Show prices with tax">
        <Switch checked={withTax} onCheckedChange={setWithTax} />
      </Field>
      <p className="px-1 text-heading font-semibold text-ink">{withTax ? '$121.00' : '$100.00'}</p>
    </div>
  );
}
