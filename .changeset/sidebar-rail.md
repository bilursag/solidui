---
'@bilursag/solidui-react': minor
---

Sidebar: `collapsible="icon"` folds the column to a 68 px rail of icons instead of hiding it. Each NavItem shows only its icon (a dot stands in for its badge) and its label opens in a tooltip on the side; the header keeps its logo and the group labels fade out in place. NavItem takes a `tooltip` prop to change that text, and the aside is now `group/sidebar`, so your own content can follow its `data-state`.
