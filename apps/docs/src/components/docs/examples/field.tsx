'use client';

import * as React from 'react';
import { Button, Field, Input } from '@bilursag/solidui-react';

/*
 * The Field page's validation example. SignUpForm is the code shown beside it
 * (app/docs/field/page.tsx); ValidationDemo adds the line that says the values
 * passed, since the form only hands them to `onValid`. Nothing is sent anywhere.
 */

type Values = { name: string; email: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  return errors;
}

function SignUpForm({ onValid, onChange }: { onValid: (values: Values) => void; onChange: () => void }) {
  const [values, setValues] = React.useState<Values>({ name: '', email: '' });
  const [submitted, setSubmitted] = React.useState(false);
  const errors = submitted ? validate(values) : {};

  const change = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    onChange();
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const first = Object.keys(validate(values))[0];
    if (first) e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    else onValid(values);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <Field label="Name" error={errors.name}>
        <Input name="name" required autoComplete="off" value={values.name} onChange={change('name')} />
      </Field>
      <Field label="Email" hint="We'll send a confirmation link." error={errors.email}>
        <Input name="email" type="email" required autoComplete="off" value={values.email} onChange={change('email')} />
      </Field>
      <Button type="submit" className="self-start">Create account</Button>
    </form>
  );
}

export function ValidationDemo() {
  const [valid, setValid] = React.useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SignUpForm onValid={() => setValid(true)} onChange={() => setValid(false)} />
      <p role="status" className="min-h-5 px-1 text-caption font-medium text-ink-2">
        {valid ? 'Both fields are valid. This demo sends nothing.' : ''}
      </p>
    </div>
  );
}
