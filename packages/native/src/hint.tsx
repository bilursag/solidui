import * as React from 'react';
import { Platform, Text } from 'react-native';

const web = Platform.OS === 'web';
const hidden = { display: 'none' } as const;

/**
 * A screen reader hint on every platform. iOS and Android read accessibilityHint;
 * React Native Web drops it, so there the hint becomes the element's description:
 * aria-describedby pointing at a hidden copy of the text. Spread `hintProps` on the
 * element and render `hintNode` anywhere inside the component. Internal.
 */
export function useHint(hint: string | undefined) {
  const id = React.useId();
  if (!web) return { hintProps: { accessibilityHint: hint }, hintNode: null };
  if (!hint) return { hintProps: {}, hintNode: null };
  return {
    hintProps: { 'aria-describedby': id } as { accessibilityHint?: string },
    hintNode: (
      <Text nativeID={id} style={hidden}>
        {hint}
      </Text>
    ),
  };
}
