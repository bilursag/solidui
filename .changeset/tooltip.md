---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

New `Tooltip`, with `TooltipTrigger`, `TooltipContent` and an optional `TooltipProvider`: a short label for an element, as a small inverted bubble.

- On the web it's built on Radix Tooltip. It opens on hover after 300 ms and also on keyboard focus, closes with Escape, and is announced as the element's description. Each `Tooltip` works on its own; in a `TooltipProvider` (a toolbar, for instance) its tooltips share the delay, so moving to the next one opens it at once.
- On React Native it shows on a long press, with a light haptic, above the element (or below when there's no room), for 1.5 s or until the next tap. A text tooltip becomes the element's `accessibilityHint`.

`Badge` now forwards its ref, so it can be a `TooltipTrigger` on React 18 too.
