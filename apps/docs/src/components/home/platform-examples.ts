/**
 * The cross-platform examples on the homepage: the same small component written
 * for @bilursag/solidui-react and for @bilursag/solidui-native. Each source is a
 * complete file that type-checks against the package it imports (lucide-react
 * icons on the web, phosphor-react-native in React Native, as in the docs and
 * the playground). Kept line for line where the platforms allow, so the
 * comparison lines up; the lines that differ are found by comparing the two.
 */
export type PlatformExampleSource = {
  id: string;
  /** The tab's label. */
  label: string;
  /** The file name shown over both panes. */
  file: string;
  /** Props that mean the same on both platforms. */
  shared: string[];
  /** What changes between the platforms, as code on each side. */
  changes: { topic: string; web: string; native: string }[];
  web: string;
  native: string;
};

const actionsWeb = `
import { Button } from '@bilursag/solidui-react';
import { Plus } from 'lucide-react';

type Props = { onCancel: () => void; onCreate: () => void };

export function Actions({ onCancel, onCreate }: Props) {
  return (
    <>
      <Button variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button onClick={onCreate}>
        <Plus /> New project
      </Button>
    </>
  );
}
`;

const actionsNative = `
import { Button } from '@bilursag/solidui-native';
import { PlusIcon } from 'phosphor-react-native';

type Props = { onCancel: () => void; onCreate: () => void };

export function Actions({ onCancel, onCreate }: Props) {
  return (
    <>
      <Button variant="secondary" onPress={onCancel}>
        Cancel
      </Button>
      <Button leftIcon={PlusIcon} onPress={onCreate}>
        New project
      </Button>
    </>
  );
}
`;

const fieldWeb = `
import { useState } from 'react';
import { Field, Input } from '@bilursag/solidui-react';
import { Mail } from 'lucide-react';

type Props = { error?: string };

export function EmailField({ error }: Props) {
  const [email, setEmail] = useState('');
  return (
    <Field label="Email" error={error}>
      <Input
        type="email"
        name="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        leading={<Mail />}
      />
    </Field>
  );
}
`;

const fieldNative = `
import { useState } from 'react';
import { Field, Input } from '@bilursag/solidui-native';
import { EnvelopeSimpleIcon } from 'phosphor-react-native';

type Props = { error?: string };

export function EmailField({ error }: Props) {
  const [email, setEmail] = useState('');
  return (
    <Field label="Email" error={error}>
      <Input
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
        leftIcon={EnvelopeSimpleIcon}
      />
    </Field>
  );
}
`;

const payWeb = `
import { useState } from 'react';
import { Button } from '@bilursag/solidui-react';
import { Lock } from 'lucide-react';

type Props = { pay: () => Promise<void> };

export function PayButton({ pay }: Props) {
  const [paying, setPaying] = useState(false);

  async function handlePay() {
    setPaying(true);
    try {
      await pay();
    } finally {
      setPaying(false);
    }
  }

  return (
    <Button
      block
      loading={paying}
      onClick={handlePay}
    >
      <Lock /> Pay $48.00
    </Button>
  );
}
`;

const payNative = `
import { useState } from 'react';
import { Button } from '@bilursag/solidui-native';
import { LockIcon } from 'phosphor-react-native';

type Props = { pay: () => Promise<void> };

export function PayButton({ pay }: Props) {
  const [paying, setPaying] = useState(false);

  async function handlePay() {
    setPaying(true);
    try {
      await pay();
    } finally {
      setPaying(false);
    }
  }

  return (
    <Button
      block
      loading={paying}
      onPress={handlePay}
      leftIcon={LockIcon}
    >
      Pay $48.00
    </Button>
  );
}
`;

export const platformExamples: PlatformExampleSource[] = [
  {
    id: 'buttons',
    label: 'Buttons',
    file: 'Actions.tsx',
    shared: ['variant', 'size', 'shape', 'disabled'],
    changes: [
      { topic: 'Event', web: 'onClick', native: 'onPress' },
      { topic: 'Icon', web: '<Plus />', native: 'leftIcon={PlusIcon}' },
    ],
    web: actionsWeb.trim(),
    native: actionsNative.trim(),
  },
  {
    id: 'field',
    label: 'Form field',
    file: 'EmailField.tsx',
    shared: ['label', 'hint', 'error', 'optional'],
    changes: [
      { topic: 'Keyboard', web: 'type="email"', native: 'keyboardType="email-address"' },
      { topic: 'Change', web: 'onChange', native: 'onChangeText' },
      { topic: 'Icon', web: 'leading={<Mail />}', native: 'leftIcon={EnvelopeSimpleIcon}' },
    ],
    web: fieldWeb.trim(),
    native: fieldNative.trim(),
  },
  {
    id: 'loading',
    label: 'Loading state',
    file: 'PayButton.tsx',
    shared: ['loading', 'block', 'size'],
    changes: [
      { topic: 'Event', web: 'onClick', native: 'onPress' },
      { topic: 'Icon', web: '<Lock />', native: 'leftIcon={LockIcon}' },
    ],
    web: payWeb.trim(),
    native: payNative.trim(),
  },
];
