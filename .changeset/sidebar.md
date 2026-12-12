---
"@bilursag/solidui-react": minor
---

New `Sidebar` for the web: a column of navigation beside the page, for apps and dashboards. It's built from `SidebarLayout`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup` (with a `label`), `SidebarFooter`, `SidebarInset` and `SidebarTrigger`, and `useSidebar()` gives you its state.

You write the content once. When there's room it's a sticky column that `SidebarTrigger` folds away. Below `collapse` (640, 768 by default, or 1024 px of the layout's own width, a container query) the same content opens in a drawer, and following a link there closes it. Sidebar is web-only: on React Native, Expo Router and React Navigation already give you drawers and tabs.
