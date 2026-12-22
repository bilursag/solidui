'use client';

import * as React from 'react';
import { Field, RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';

/* The RadioGroup page's example that keeps state; it mirrors the code shown beside it (app/docs/radio-group/page.tsx). */

const plans = [
  { value: 'monthly', label: 'Monthly', price: '$12 a month', total: '$12' },
  { value: 'yearly', label: 'Yearly', price: '$120 a year: two months free', total: '$120' },
];

export function PlanDemo() {
  const [plan, setPlan] = React.useState('yearly');
  const id = React.useId();
  const chosen = plans.find((p) => p.value === plan)!;
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Field label="Billing">
        <RadioGroup name="plan" value={plan} onValueChange={setPlan}>
          {plans.map((p) => (
            <div key={p.value} className="flex items-start gap-3">
              <RadioGroupItem id={`${id}-${p.value}`} value={p.value} aria-describedby={`${id}-${p.value}-hint`} />
              <div className="flex flex-col gap-0.5">
                <label htmlFor={`${id}-${p.value}`} className="text-body font-medium text-ink">{p.label}</label>
                <p id={`${id}-${p.value}-hint`} className="text-caption font-medium text-ink-2">{p.price}</p>
              </div>
            </div>
          ))}
        </RadioGroup>
      </Field>
      <p className="px-1 text-caption font-medium text-ink-2">Due today: {chosen.total}</p>
    </div>
  );
}
