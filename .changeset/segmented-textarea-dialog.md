---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

SegmentedControl, Textarea and Dialog (web + native).

- SegmentedControl / SegmentedControlItem: `value`, `defaultValue`, `onValueChange`, sizes `sm` (36 px) and `md` (44 px), `shape` (`pill` | `rounded`), `block`, `disabled`. A thumb slides on the spring to the chosen segment; segments share the width equally. On the web they are radio inputs (Tab enters once, arrow keys move the choice, forms get the value); on native, a selection haptic and `icon` on each item.
- Textarea: the Input look for multi-line text, works inside `<Field>`. Web: `rows` (3), `autoResize` with `maxRows` (CSS field-sizing). Native: grows with its text from `rows` to `maxRows`.
- Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose. Web: built on Radix Dialog (new dependency `@radix-ui/react-dialog`); `placement` `responsive` (a bottom sheet under 640 px, centered above), `center` or `bottom`; `size`, `showClose`, `closeLabel`, `container`. Native: a bottom sheet you can drag down to close, or `placement="center"`; the back button closes it. Native now needs `react-native-safe-area-context` (a new peer dependency) to keep the sheet clear of the home indicator.
