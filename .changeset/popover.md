---
'@bilursag/solidui-react': minor
'@bilursag/solidui-native': minor
---

Popover: a small panel that opens from a button and stays until you close it, for filters, quick edits and details.

- Web: built on Radix Popover. Focus moves in, and Escape or a click outside closes it, sending focus back to the button. It's 288 px wide on the surface with the overlay shadow, flips and shifts to stay on screen, and scrolls when it doesn't fit.
- The parts are `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverClose`, `PopoverContent` (with `container`), `PopoverHeader`, `PopoverTitle` (it names the panel for screen readers) and `PopoverDescription`.
- React Native: the same parts, opening as Dialog's bottom sheet. `side`, `align` and `sideOffset` are accepted and ignored.
