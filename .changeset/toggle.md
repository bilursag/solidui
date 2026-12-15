---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Toggle and ToggleGroup. A Toggle is a button that stays pressed until it's pressed again, such as bold in an editor or a favorite. The `ghost` variant (the default) is quiet while off and takes the brand tint while on. The `secondary` variant sits on the gray fill while off and takes the brand color while on, because a tint would barely differ from the fill. Sizes are `sm`, `md` and `lg`, with `shape` like Button's, and it's square with an icon alone. ToggleGroup puts a few in a row that work as one: `type="single"` keeps at most one on, and `type="multiple"` any number. Its items take the group's variant, size and shape. On the web they're built on Radix Toggle and ToggleGroup: screen readers hear aria-pressed, and Tab enters the group once while the arrow keys move between its items. On React Native they're toggle buttons with a selection haptic.
