import * as React from 'react';
import { View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { SegmentedControlItem, SegmentedTrack, type SegmentedControlItemProps, type SegmentedControlProps } from './segmented-control.js';

type TabsCtx = { value: string | undefined; select: (value: string) => void };
const TabsContext = React.createContext<TabsCtx | null>(null);

function useTabs(part: string) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error(`${part} must be inside Tabs.`);
  return ctx;
}

export interface TabsProps extends ViewProps {
  /** Controlled value (the shown tab's value). Pair it with `onValueChange`. */
  value?: string;
  /** Starting tab when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/**
 * Panels of content under a row of tabs; one panel shows at a time. The list
 * looks like SegmentedControl (the thumb slides on the spring, with a selection
 * tick) and screen readers hear tabs. Same parts as @bilursag/solidui-react.
 */
export function Tabs({ value: valueProp, defaultValue, onValueChange, className, ...props }: TabsProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const value = valueProp ?? inner;
  const select = React.useCallback(
    (v: string) => {
      if (valueProp === undefined) setInner(v);
      onValueChange?.(v);
    },
    [valueProp, onValueChange],
  );
  return (
    <TabsContext.Provider value={{ value, select }}>
      <View className={cx('gap-4', className)} {...props} />
    </TabsContext.Provider>
  );
}

export interface TabsListProps
  extends Pick<SegmentedControlProps, 'size' | 'shape' | 'block' | 'disabled' | 'haptics' | 'accessibilityLabel' | 'className'> {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/** The row of tabs. Triggers must be direct children (an array from .map() is fine). */
export function TabsList(props: TabsListProps) {
  const { value, select } = useTabs('TabsList');
  return <SegmentedTrack {...props} kind="tab" value={value} onValueChange={select} />;
}

export type TabsTriggerProps = SegmentedControlItemProps;

/** One tab: text, an icon, or both. An icon-only tab needs an accessibilityLabel. */
export function TabsTrigger(props: TabsTriggerProps) {
  return <SegmentedControlItem {...props} />;
}

export interface TabsContentProps extends ViewProps {
  value: string;
  className?: string;
}

/** The panel of one tab; only the chosen tab's panel is rendered. It fades in when shown. */
export function TabsContent({ value, className, children, ...props }: TabsContentProps) {
  const ctx = useTabs('TabsContent');
  if (ctx.value !== value) return null;
  return (
    // Plain wrapper for the entering animation; the classes go on the inner View.
    <Animated.View entering={FadeIn.duration(motion.durationFade)}>
      <View className={className} {...props}>
        {children}
      </View>
    </Animated.View>
  );
}
