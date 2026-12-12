'use client';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * A person's picture, or their initials on the brand tint while it loads or when
 * there is none. With no name either, a silhouette.
 *
 *   <Avatar src={user.photo} name="María José Rojas" status="online" />
 *   <AvatarGroup max={3}>{people.map((p) => <Avatar key={p.id} src={p.photo} name={p.name} />)}</AvatarGroup>
 */
export const avatarVariants = cva(
  'relative inline-flex shrink-0 select-none items-center justify-center bg-brand-tint font-rounded font-semibold leading-none text-brand-ink',
  {
    variants: {
      size: {
        xs: 'size-6 text-[10px]',
        sm: 'size-8 text-[13px]',
        md: 'size-10 text-[15px]',
        lg: 'size-12 text-[18px]',
        xl: 'size-16 text-[24px]',
      },
      shape: { circle: 'rounded-pill', rounded: '' },
    },
    // shape="rounded": the radius grows with the size, so every size looks like the same shape.
    compoundVariants: [
      { shape: 'rounded', size: ['xs', 'sm'], class: 'rounded-check' },
      { shape: 'rounded', size: ['md', 'lg'], class: 'rounded-item' },
      { shape: 'rounded', size: 'xl', class: 'rounded-row' },
    ],
    defaultVariants: { size: 'md', shape: 'circle' },
  },
);

type Size = NonNullable<VariantProps<typeof avatarVariants>['size']>;
type Shape = NonNullable<VariantProps<typeof avatarVariants>['shape']>;
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

const statusColor: Record<AvatarStatus, string> = {
  online: 'bg-success',
  away: 'bg-warning',
  busy: 'bg-danger',
  offline: 'bg-ink-3',
};
const statusName: Record<AvatarStatus, string> = { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' };
const dotSize: Record<Size, string> = { xs: 'size-2', sm: 'size-2.5', md: 'size-3', lg: 'size-3.5', xl: 'size-4' };
// In a group each avatar overlaps the previous one by about a quarter of its width.
const overlap: Record<Size, string> = {
  xs: '[&>*+*]:-ml-1.5',
  sm: '[&>*+*]:-ml-2',
  md: '[&>*+*]:-ml-2.5',
  lg: '[&>*+*]:-ml-3',
  xl: '[&>*+*]:-ml-4',
};

/** The first letter of the first and the last word: "María José Rojas" → "MR". */
export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  const first = Array.from(words[0])[0];
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] : '';
  return (first + last).toLocaleUpperCase();
}

type GroupCtx = { size?: Size; shape?: Shape };
const GroupContext = React.createContext<GroupCtx | null>(null);

export interface AvatarProps extends Omit<React.ComponentProps<'span'>, 'children'>, VariantProps<typeof avatarVariants> {
  /** The picture. Until it loads, or if it fails, the initials show instead. */
  src?: string;
  /** The person's name: gives the initials and the accessible name. */
  name?: string;
  /** The accessible name, when it should differ from `name`. */
  alt?: string;
  /** Shown instead of the initials (an icon, for instance). */
  fallback?: React.ReactNode;
  /** A dot in the corner: online (green), away (amber), busy (red) or offline (gray). */
  status?: AvatarStatus;
  /** How screen readers say the status, after the name; translate it here. "Online" by default. */
  statusLabel?: string;
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, src, name, alt, fallback, status, statusLabel, size, shape, ...props }, ref) => {
    const group = React.useContext(GroupContext);
    const s = size ?? group?.size ?? 'md';
    const sh = shape ?? group?.shape ?? 'circle';

    // The src that loaded or failed; a new src starts over.
    const [loaded, setLoaded] = React.useState<string | null>(null);
    const [failed, setFailed] = React.useState<string | null>(null);
    const showImage = !!src && failed !== src;
    const visible = showImage && loaded === src;
    // A cached picture can finish before React hydrates and misses onLoad: check it on mount.
    const imgRef = React.useCallback(
      (img: HTMLImageElement | null) => {
        if (!img || !src || !img.complete) return;
        if (img.naturalWidth > 0) setLoaded(src);
        else setFailed(src);
      },
      [src],
    );

    const who = alt ?? name;
    const label = who && status ? `${who}, ${statusLabel ?? statusName[status]}` : who;
    const text = name ? initials(name) : '';

    return (
      <span
        ref={ref}
        data-slot="avatar"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cn(avatarVariants({ size: s, shape: sh }), group && 'ring-2 ring-surface', className)}
        {...props}
      >
        <span aria-hidden className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit]">
          {!visible &&
            (fallback ??
              (text || (
                <svg viewBox="0 0 24 24" fill="currentColor" className="mt-[30%] size-full opacity-60">
                  <circle cx="12" cy="8" r="5" />
                  <path d="M2 24c0-6 4.5-9.5 10-9.5S22 18 22 24z" />
                </svg>
              )))}
          {showImage && (
            <img
              ref={imgRef}
              src={src}
              alt=""
              draggable={false}
              onLoad={() => setLoaded(src)}
              onError={() => setFailed(src)}
              className={cn(
                'absolute inset-0 size-full object-cover transition-opacity duration-(--sui-dur-fade)',
                visible ? 'opacity-100' : 'opacity-0',
              )}
            />
          )}
        </span>
        {status && (
          <span
            data-slot="avatar-status"
            aria-hidden
            className={cn(
              'absolute rounded-pill ring-2 ring-surface',
              sh === 'circle' ? 'bottom-0 right-0' : '-bottom-0.5 -right-0.5',
              dotSize[s],
              statusColor[status],
            )}
          />
        )}
      </span>
    );
  },
);
Avatar.displayName = 'Avatar';

export interface AvatarGroupProps extends React.ComponentProps<'div'> {
  /** Size of every avatar in the group. */
  size?: Size;
  /** Shape of every avatar in the group. */
  shape?: Shape;
  /** Show at most this many; the rest become one "+N" avatar. */
  max?: number;
  /** The accessible name of the "+N" avatar; translate it here. "3 more" by default. */
  moreLabel?: (count: number) => string;
}

/** Avatars side by side, each overlapping the previous one, with a ring in the surface color between them. */
export function AvatarGroup({ size = 'md', shape = 'circle', max, moreLabel, className, children, ...props }: AvatarGroupProps) {
  const items = React.Children.toArray(children).filter(React.isValidElement);
  const shown = max !== undefined && items.length > max ? items.slice(0, Math.max(0, max)) : items;
  const rest = items.length - shown.length;
  return (
    <GroupContext.Provider value={{ size, shape }}>
      <div data-slot="avatar-group" className={cn('flex items-center', overlap[size], className)} {...props}>
        {shown}
        {rest > 0 && (
          <span
            data-slot="avatar-more"
            role="img"
            aria-label={moreLabel ? moreLabel(rest) : `${rest} more`}
            className={cn(avatarVariants({ size, shape }), 'bg-fill text-ink-2 ring-2 ring-surface')}
          >
            <span aria-hidden>+{rest}</span>
          </span>
        )}
      </div>
    </GroupContext.Provider>
  );
}
