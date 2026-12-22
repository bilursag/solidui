'use client';

import * as React from 'react';
import { Button, Checkbox, Fieldset, type CheckedState } from '@bilursag/solidui-react';

/*
 * The Checkbox page's examples that keep state. Each mirrors the code shown
 * beside it (app/docs/checkbox/page.tsx); TermsDemo adds the line that says the
 * form passed. Nothing leaves the page.
 */

function TermsForm({ onAccept }: { onAccept: () => void }) {
  const [accepted, setAccepted] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const id = React.useId();

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!accepted) {
      setError('Accept the terms to continue.');
      return;
    }
    onAccept();
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-3 text-body font-medium text-ink">
          <Checkbox
            name="terms"
            required
            checked={accepted}
            onCheckedChange={(on) => { setAccepted(on); if (on) setError(undefined); }}
            invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
          />
          I accept the terms of service
        </label>
        {error && <p id={`${id}-error`} role="alert" className="px-1 text-caption font-medium text-danger-ink">{error}</p>}
      </div>
      <Button type="submit" className="self-start">Continue</Button>
    </form>
  );
}

export function TermsDemo() {
  const [done, setDone] = React.useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <TermsForm onAccept={() => setDone(true)} />
      <p role="status" className="min-h-5 px-1 text-caption font-medium text-ink-2">{done ? 'Accepted. This demo sends nothing.' : ''}</p>
    </div>
  );
}

const toppings = ['Mushrooms', 'Olives', 'Peppers'];

export function SelectAllDemo() {
  const [picked, setPicked] = React.useState<string[]>(['Mushrooms']);
  const all: CheckedState = picked.length === toppings.length ? true : picked.length > 0 ? 'indeterminate' : false;
  return (
    <Fieldset legend="Toppings">
      <label className="flex items-center gap-3 text-body font-medium text-ink">
        <Checkbox checked={all} onCheckedChange={(on) => setPicked(on ? toppings : [])} />
        All toppings
      </label>
      <div className="flex flex-col gap-3 pl-9">
        {toppings.map((t) => (
          <label key={t} className="flex items-center gap-3 text-body font-medium text-ink">
            <Checkbox
              name="toppings"
              value={t}
              checked={picked.includes(t)}
              onCheckedChange={(on) => setPicked((p) => (on ? [...p, t] : p.filter((x) => x !== t)))}
            />
            {t}
          </label>
        ))}
      </div>
    </Fieldset>
  );
}

export function ControlledDemo() {
  const [on, setOn] = React.useState(false);
  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-3 text-body font-medium text-ink">
        <Checkbox checked={on} onCheckedChange={setOn} />
        Send me a weekly summary
      </label>
      <p className="px-1 text-caption font-medium text-ink-2">{on ? 'A summary arrives every Monday.' : 'No summary.'}</p>
    </div>
  );
}
