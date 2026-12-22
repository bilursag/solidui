'use client';

import * as React from 'react';
import { Button, Checkbox, Field, Textarea } from '@bilursag/solidui-react';

/*
 * The Textarea page's examples that keep state. Each mirrors the code shown
 * beside it (app/docs/textarea/page.tsx); FeedbackDemo adds the line that says
 * the form passed, since the form only hands its values to `onSend`.
 * Nothing typed here leaves the page.
 */

const MAX = 280;

export function CharacterCountDemo() {
  const [bio, setBio] = React.useState('');
  return (
    <Field label="Bio" hint={`${bio.length} / ${MAX} characters`} className="w-full max-w-md">
      <Textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={MAX} autoResize rows={3} maxRows={8} />
    </Field>
  );
}

function FeedbackForm({ onSend }: { onSend: (feedback: { message: string; contact: boolean }) => void }) {
  const [message, setMessage] = React.useState('');
  const [contact, setContact] = React.useState(false);
  const [error, setError] = React.useState<string>();

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError('Tell us a little more: at least 10 characters.');
      return;
    }
    setError(undefined);
    onSend({ message: message.trim(), contact });
    setMessage('');
    setContact(false);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <Field label="What could we do better?" error={error}>
        <Textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)} autoResize rows={3} maxRows={8} />
      </Field>
      <label className="flex items-center gap-3 text-body font-medium text-ink">
        <Checkbox name="contact" checked={contact} onCheckedChange={setContact} />
        You can email me about this
      </label>
      <Button type="submit" className="self-start">Send feedback</Button>
    </form>
  );
}

export function FeedbackDemo() {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FeedbackForm onSend={() => setSent(true)} />
      <p role="status" className="min-h-5 px-1 text-caption font-medium text-ink-2">
        {sent ? 'Thanks: the form passed. This demo sends nothing.' : ''}
      </p>
    </div>
  );
}
