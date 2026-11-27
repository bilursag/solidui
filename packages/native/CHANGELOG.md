# @bilursag/solidui-native

## 0.2.1

### Patch Changes

- 2736876: Fix `Button` and pressable `Card` rendering without their classes (no background, height or alignment) on React Native. NativeWind drops every class of an element whose style also holds a Reanimated animated style, so the press scale now lives on an outer `Animated.View` and the classes on a plain `Pressable`. `style` now sets the outer layout (margins, flex, width); `className` still styles the button itself.
  - @bilursag/solidui-tokens@0.2.1

## 0.2.0

### Minor Changes

- 0125471: New `QuantityStepper` (web and React Native): the number rolls up or down with each change, and at a limit it shakes (with a warning buzz on phones) instead of doing nothing. On React Native it is a single "adjustable" element for VoiceOver and TalkBack, with a selection tick on each change.

  `Button` with `loading` now crossfades: the label fades out while the spinner grows in, instead of a hard swap.

  All motion follows the reduced-motion setting. The web animations live in `styles.css` / `no-fonts.css`, so keep importing one of them.

### Patch Changes

- @bilursag/solidui-tokens@0.2.0
