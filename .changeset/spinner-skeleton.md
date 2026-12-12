---
'@bilursag/solidui-react': minor
'@bilursag/solidui-native': minor
---

Spinner and Skeleton.

- `Spinner`: the ring from Button's loading state as its own component, in sm, md and lg (16, 20 and 32 px). On the web it takes the text color. It's announced as "Loading" (`label` translates it, and `label={null}` makes it decorative). Under reduced motion it keeps turning, slower. On React Native it's the same ring drawn with Reanimated, with a `color` prop, and Button's `loading` now uses it instead of ActivityIndicator, so both platforms look the same.
- `Skeleton` and `SkeletonText`: placeholders in the shape of content that's still loading, in rounded, pill or circle shapes and sized with classes. SkeletonText draws lines as tall as the text around them, so nothing jumps when the content arrives. They pulse softly, hold still under reduced motion, and are hidden from screen readers.
