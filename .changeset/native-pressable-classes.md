---
"@bilursag/solidui-native": patch
---

Fix `Button` and pressable `Card` rendering without their classes (no background, height or alignment) on React Native. NativeWind drops every class of an element whose style also holds a Reanimated animated style, so the press scale now lives on an outer `Animated.View` and the classes on a plain `Pressable`. `style` now sets the outer layout (margins, flex, width); `className` still styles the button itself.
