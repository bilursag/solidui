'use client';

import * as React from 'react';

/**
 * A playground's options (the props picked below the preview): the current
 * values, a setter per key, whether they are at their defaults, and a reset.
 * The visitor's input in the preview (text typed, a box ticked) is kept apart
 * by each playground, so changing an option doesn't clear it.
 */
export function useOptions<T extends Record<string, unknown>>(defaults: T) {
  const [opts, setOpts] = React.useState<T>(defaults);
  const set = React.useCallback(<K extends keyof T>(key: K, value: T[K]) => setOpts((o) => ({ ...o, [key]: value })), []);
  const pristine = (Object.keys(defaults) as (keyof T)[]).every((k) => opts[k] === defaults[k]);
  const reset = React.useCallback(() => setOpts(defaults), [defaults]);
  return { opts, set, setOpts, pristine, reset };
}
