import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { cx } from './lib.js';
import { Text } from './text.js';

export interface SeparatorProps extends ViewProps {
  /** A line across (default) or a line up and down, between items in a row. */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Only for looks (default): screen readers skip it. Set it to false when the
   * line splits the content into parts, and it's announced as a separator.
   */
  decorative?: boolean;
  className?: string;
  /** Text in the middle of the line ("or"). */
  children?: React.ReactNode;
}

/**
 * A thin line in the theme's line color, between groups of content, the same as
 * on the web. Give it text ("or") and the text sits in the middle of the line.
 */
export function Separator({ orientation = 'horizontal', decorative = true, className, children, ...props }: SeparatorProps) {
  const vertical = orientation === 'vertical';
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'separator' as const };
  const line = <View className={cx('flex-1 bg-line', vertical ? 'w-px' : 'h-px')} />;
  if (children != null && children !== false) {
    return (
      <View
        {...a11y}
        className={cx('items-center gap-3', vertical ? 'min-h-4 self-stretch' : 'w-full flex-row', className)}
        {...props}
      >
        {line}
        {typeof children === 'string' ? (
          <Text variant="caption" weight="semibold" tone="ink-2">
            {children}
          </Text>
        ) : (
          children
        )}
        {line}
      </View>
    );
  }
  return (
    <View
      {...a11y}
      className={cx('bg-line', vertical ? 'min-h-4 w-px self-stretch' : 'h-px w-full', className)}
      {...props}
    />
  );
}
