---
"@bilursag/solidui-react": minor
"@bilursag/solidui-native": minor
---

New `Navbar`, the bar at the top of a site or an app, built from `NavbarBrand`, `NavbarLinks`, `NavbarActions` and `NavbarMenu`. Below a width (`collapse`: 640, 768 by default, or 1024 px) the links fold into a menu button that opens a drawer from the side. You can put the same `NavbarLinks` in the bar and in the menu: its `NavItem`s are a row of size `sm` in the bar and a column of size `md` in the drawer. Following a link in the drawer closes it, and so does widening past the fold. On the web it folds by the navbar's own width (a container query), so it also works inside a narrow panel, and it's sticky, on the canvas color, blurred. On React Native it folds by its measured width and leaves room for the status bar. `NavItem` now takes its default size from the navbar it's in.
