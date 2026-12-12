import * as React from 'react';
import type { ViewProps } from 'react-native';
import { cx } from './lib.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogContentProps,
  type DialogProps,
  type DialogTriggerProps,
} from './dialog.js';
import type { TextProps } from './text.js';

/**
 * The web's floating Popover, as a bottom sheet: on a phone a panel next to a
 * button is cramped and easy to miss, so it rises from the bottom edge (drag it
 * down, tap the scrim or use the back button to close it). The same parts as
 * @bilursag/solidui-react, so shared code reads the same on both platforms.
 *
 *   <Popover>
 *     <PopoverTrigger><Button variant="secondary">Filters</Button></PopoverTrigger>
 *     <PopoverContent>
 *       <PopoverHeader><PopoverTitle>Filters</PopoverTitle></PopoverHeader>
 *       …
 *     </PopoverContent>
 *   </Popover>
 */
export type PopoverProps = DialogProps;
export function Popover(props: PopoverProps) {
  return <Dialog {...props} />;
}

export type PopoverTriggerProps = DialogTriggerProps;
/** Opens the sheet when its child is pressed. */
export function PopoverTrigger(props: PopoverTriggerProps) {
  return <DialogTrigger {...props} />;
}

/** Closes the sheet when its child is pressed (after the child's own onPress). */
export function PopoverClose(props: PopoverTriggerProps) {
  return <DialogClose {...props} />;
}

export interface PopoverContentProps extends Omit<DialogContentProps, 'placement' | 'size'> {
  /** Web only (where it floats beside the trigger); ignored here. */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Web only; ignored here. */
  align?: 'start' | 'center' | 'end';
  /** Web only; ignored here. */
  sideOffset?: number;
}

/** The sheet: Dialog's bottom sheet, with its grabber and close button. Give it a PopoverTitle. */
export function PopoverContent({ side: _side, align: _align, sideOffset: _offset, ...props }: PopoverContentProps) {
  return <DialogContent placement="bottom" {...props} />;
}

export function PopoverHeader({ className, ...props }: ViewProps & { className?: string }) {
  return <DialogHeader className={cx('gap-1', className)} {...props} />;
}

export function PopoverTitle(props: Omit<TextProps, 'variant'>) {
  return <DialogTitle {...props} />;
}

export function PopoverDescription(props: Omit<TextProps, 'variant'>) {
  return <DialogDescription {...props} />;
}
