---
'@bilursag/solidui-react': minor
'@bilursag/solidui-native': minor
---

Field works with every control, and there's a new Fieldset.

- `QuantityStepper` now takes its name and description from a surrounding `Field`, on the web through aria-labelledby and aria-describedby, and on React Native as its accessibilityLabel and accessibilityHint.
- On the web, a Field around a group control (RadioGroup, SegmentedControl, QuantityStepper) no longer points its `<label for>` at an element that doesn't exist; the group takes the label by aria-labelledby.
- `Fieldset`: a titled group of controls that each have their own label, like a few checkboxes or an address. It takes `legend`, `hint`, `error`, `optional` and `orientation`. An error marks every control inside as invalid. On the web, `disabled` disables everything inside, and Input dims inside a disabled fieldset as well. On React Native the legend is a header.
- Fix: SelectTrigger's focus ring and error ring weren't drawn on the web (outline-none left the outline style at none).
