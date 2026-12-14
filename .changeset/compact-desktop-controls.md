---
'@bilursag/solidui-tokens': minor
'@bilursag/solidui-react': minor
---

Controls are a step lower on a desktop. On the web, the control heights are now CSS variables (`--sui-control-xs` … `--sui-control-xl`) that step down where `desktopMedia` matches (a wide screen with a mouse or a trackpad), like the type scale already does: xs 32, sm 36, md 40, lg 44 and xl 48 px instead of 36, 44, 52, 56 and 64. Buttons, inputs, selects, the date picker, segmented controls, tabs, pagination and accordions shrink together, so they still line up. Phones, tablets and React Native keep the touch heights. The desktop heights are exported as `desktopSize`.
