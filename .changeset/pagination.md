---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

Add Pagination: moves through pages of results (‹ 1 … 5 6 7 … 20 ›). Give it `page`, `count` and `onPageChange` and it draws the whole control. The current page sits on a dark pill (`aria-current="page"` on the web, announced as selected on React Native). The arrows stay in place and turn off at the ends, but keep focus. Past the first pages the control keeps the same width. `siblingCount` and `boundaryCount` choose how many pages show, `size` is `sm` or `md`, `compact` shows only the arrows and "3 of 20" (a polite live region), and `labels` translates what screen readers hear. On the web, `getHref` makes the pages links. For your router's Link, build it from the parts (`PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, with `asChild`), using `paginationRange()` to pick the pages. On React Native, pages give on the spring with a selection haptic.
