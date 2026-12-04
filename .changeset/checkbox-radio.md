---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Checkbox and RadioGroup / RadioGroupItem (web + native). Checkbox: `checked` (`boolean | 'indeterminate'`), `defaultChecked`, `onCheckedChange`; RadioGroup: `value`, `defaultValue`, `onValueChange`, `orientation`. Sizes `sm` (20 px) and `md` (24 px), both work inside `<Field>`. On the web they are real inputs (forms, labels, required and arrow keys work natively); on native they take `label` and `description` and the whole row is pressable. Field (web) now gives its label an id, so a RadioGroup inside it is named by aria-labelledby.
