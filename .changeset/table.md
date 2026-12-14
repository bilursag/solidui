---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Table: rows and columns of data. Build it from `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableEmpty` and `TableCaption`.

- Rows are split by a hairline. By default the table sits on a soft surface; `variant="plain"` drops the surface for a table that is already inside a Card.
- `size` is `sm` or `md`.
- `align="end"` lines numbers up with tabular figures.
- A `TableHead` with `sort` and `onSort` becomes a button with an arrow.
- A row with `selected` sits on the brand tint.
- `TableFooter` holds totals, and `TableEmpty` spans every column with a message.

On the web it is a real `<table>`. Sorted heads set `aria-sort`, and the box scrolls sideways when the table is wider than the page; `containerProps` reaches that box.

On React Native the views are announced as a table, with its rows and cells.

- `columns` gives each column its flex or width and its alignment, so heads and cells line up.
- `minWidth` makes the table scroll sideways.
- Rows take `onPress`, with a selection haptic.
- `labels` translates what screen readers hear for a sorted column.
