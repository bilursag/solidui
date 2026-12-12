---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Slider: pick a number, or a range with `[from, to]`, by dragging along a track. Callbacks give back the shape you passed: a number or an array. `onValueCommit` runs once when the thumb is let go. Also `min`, `max`, `step` and `minStepsBetweenThumbs`. `formatValue` gives the value as text for screen readers and for the bubble that `showValue` shows above the thumb. `thumbLabels` names each thumb of a range, and inside a Field the label names it. The white knob grows on the spring while pressed. Two sizes. On the web it's built on Radix Slider (arrow keys, Page Up/Down, Home/End, and `name` for forms); on React Native you can touch anywhere on the track, each thumb is adjustable for screen readers, and steps tick with haptics.
