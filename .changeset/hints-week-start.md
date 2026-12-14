---
'@bilursag/solidui-native': patch
'@bilursag/solidui-react': patch
---

The first day of the week is right without Intl week info. Calendar and DatePicker read it from `Intl.Locale`, which Hermes on React Native and Firefox don't provide, so the week started on Monday there even for locales like `en-US`. A small CLDR table now covers those runtimes: the locale's region, else its language's most likely region, and the `-u-fw-` extension.

On React Native Web, screen reader hints are no longer dropped: a Field's hint or error, a Checkbox description, a tooltip and any `accessibilityHint` become the element's description (`aria-describedby`). iOS and Android keep `accessibilityHint`. A tooltip that repeats its button's label is no longer read twice.
