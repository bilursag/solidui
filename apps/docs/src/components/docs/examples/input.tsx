'use client';

import * as React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Field, Input } from '@bilursag/solidui-react';

/*
 * The Input page's examples that keep state. Each mirrors the code shown
 * beside it (app/docs/input/page.tsx), except that the demo fields turn the
 * browser's autofill off. Nothing typed here leaves the page.
 */

export function PasswordDemo() {
  const [visible, setVisible] = React.useState(false);
  return (
    <Field label="Password" hint="At least 8 characters." className="w-full max-w-sm">
      <Input
        type={visible ? 'text' : 'password'}
        autoComplete="off"
        trailing={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label="Show password"
            aria-pressed={visible}
            className="rounded-item p-1 text-ink-2 hover:text-ink focus-visible:focus-ring"
          >
            {visible ? <EyeOff /> : <Eye />}
          </button>
        }
      />
    </Field>
  );
}

export function ControlledDemo() {
  const [code, setCode] = React.useState('');
  return (
    <Field label="Promo code" hint="Letters and numbers, up to 12." className="w-full max-w-sm">
      <Input
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12))}
        className="font-mono tracking-wide"
        autoComplete="off"
      />
    </Field>
  );
}
