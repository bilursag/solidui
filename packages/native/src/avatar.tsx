import * as React from 'react';
import { Image, Text as RNText, StyleSheet, View, type ImageSourcePropType, type ViewProps } from 'react-native';
import { radius } from '@bilursag/solidui-tokens';
import { useTheme } from './theme.js';

/**
 * A person's picture, or their initials on the brand tint while it loads or when
 * there is none. With no name either, a silhouette. Same API as @bilursag/solidui-react.
 */
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type Shape = 'circle' | 'rounded';
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

const sizes: Record<Size, number> = { xs: 24, sm: 32, md: 40, lg: 48, xl: 64 };
const fontSizes: Record<Size, number> = { xs: 10, sm: 13, md: 15, lg: 18, xl: 24 };
const dots: Record<Size, number> = { xs: 8, sm: 10, md: 12, lg: 14, xl: 16 };
// shape="rounded": the radius grows with the size, so every size looks like the same shape.
const roundedRadius: Record<Size, number> = { xs: radius.check, sm: radius.check, md: radius.item, lg: radius.item, xl: radius.row };
// In a group each avatar overlaps the previous one by about a quarter of its width.
const overlaps: Record<Size, number> = { xs: 6, sm: 8, md: 10, lg: 12, xl: 16 };
/** The ring in the surface color around a status dot and around avatars in a group. */
const RING = 2;

const statusColor = { online: 'success', away: 'warning', busy: 'danger', offline: 'ink-3' } as const;
const statusName: Record<AvatarStatus, string> = { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' };

/** The first letter of the first and the last word: "María José Rojas" → "MR". */
export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  const first = Array.from(words[0])[0];
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] : '';
  return (first + last).toLocaleUpperCase();
}

type GroupCtx = { size: Size; shape: Shape };
const GroupContext = React.createContext<GroupCtx | null>(null);

function cornerRadius(size: Size, shape: Shape) {
  return shape === 'circle' ? sizes[size] / 2 : roundedRadius[size];
}

export interface AvatarProps extends ViewProps {
  /** The picture: a URL, or a local image (require(...)). Until it loads, or if it fails, the initials show instead. */
  src?: string | ImageSourcePropType;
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
  /** 24 (xs), 32 (sm), 40 (md, default), 48 (lg) or 64 px (xl). */
  size?: Size;
  /** circle (default) or rounded corners. */
  shape?: Shape;
  className?: string;
}

export function Avatar({
  src,
  name,
  alt,
  fallback,
  status,
  statusLabel,
  size,
  shape,
  style,
  ...props
}: AvatarProps) {
  const { colors } = useTheme();
  const group = React.useContext(GroupContext);
  const s = size ?? group?.size ?? 'md';
  const sh = shape ?? group?.shape ?? 'circle';
  const px = sizes[s];
  const r = cornerRadius(s, sh);

  // The src that loaded or failed; a new src starts over.
  const [loaded, setLoaded] = React.useState<AvatarProps['src'] | null>(null);
  const [failed, setFailed] = React.useState<AvatarProps['src'] | null>(null);
  const showImage = src !== undefined && failed !== src;
  const visible = showImage && loaded === src;

  const who = alt ?? name;
  const label = who && status ? `${who}, ${statusLabel ?? statusName[status]}` : who;
  const text = name ? initials(name) : '';
  const dot = dots[s] + RING * 2;
  const dotOffset = sh === 'circle' ? -RING : -RING * 2;

  return (
    <View
      accessible={!!label}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      accessibilityElementsHidden={!label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
      style={[{ width: px, height: px }, style]}
      {...props}
    >
      <View
        style={{
          flex: 1,
          borderRadius: r,
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors['brand-tint'],
        }}
      >
        {!visible &&
          (fallback ??
            (text ? (
              <RNText
                className="font-rounded-semibold"
                numberOfLines={1}
                style={{ fontSize: fontSizes[s], lineHeight: fontSizes[s] * 1.15, color: colors['brand-ink'], includeFontPadding: false }}
              >
                {text}
              </RNText>
            ) : (
              <View style={[StyleSheet.absoluteFill, { alignItems: 'center', opacity: 0.6 }]}>
                <View
                  style={{ marginTop: px * 0.2, width: px * 0.42, height: px * 0.42, borderRadius: px, backgroundColor: colors['brand-ink'] }}
                />
                <View
                  style={{ marginTop: px * 0.06, width: px * 0.84, height: px * 0.6, borderRadius: px, backgroundColor: colors['brand-ink'] }}
                />
              </View>
            )))}
        {showImage && (
          <Image
            source={typeof src === 'string' ? { uri: src } : src}
            onLoad={() => setLoaded(src)}
            onError={() => setFailed(src)}
            resizeMode="cover"
            style={[StyleSheet.absoluteFill, { opacity: visible ? 1 : 0 }]}
          />
        )}
      </View>
      {status && (
        <View
          style={{
            position: 'absolute',
            right: dotOffset,
            bottom: dotOffset,
            width: dot,
            height: dot,
            borderRadius: dot / 2,
            borderWidth: RING,
            borderColor: colors.surface,
            backgroundColor: colors[statusColor[status]],
          }}
        />
      )}
    </View>
  );
}

export interface AvatarGroupProps extends ViewProps {
  /** Size of every avatar in the group. */
  size?: Size;
  /** Shape of every avatar in the group. */
  shape?: Shape;
  /** Show at most this many; the rest become one "+N" avatar. */
  max?: number;
  /** The accessible name of the "+N" avatar; translate it here. "3 more" by default. */
  moreLabel?: (count: number) => string;
  className?: string;
}

/** Avatars side by side, each overlapping the previous one, with a ring in the surface color between them. */
export function AvatarGroup({ size = 'md', shape = 'circle', max, moreLabel, style, children, ...props }: AvatarGroupProps) {
  const { colors } = useTheme();
  const items = React.Children.toArray(children).filter(React.isValidElement);
  const shown = max !== undefined && items.length > max ? items.slice(0, Math.max(0, max)) : items;
  const rest = items.length - shown.length;
  const r = cornerRadius(size, shape) + RING;
  // Each item is wrapped in a ring, so it overlaps by the ring on both sides as well.
  const ring = (i: number) => ({
    padding: RING,
    borderRadius: r,
    backgroundColor: colors.surface,
    marginLeft: i === 0 ? 0 : -(overlaps[size] + RING * 2),
  });
  return (
    <GroupContext.Provider value={{ size, shape }}>
      <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]} {...props}>
        {shown.map((child, i) => (
          <View key={child.key ?? i} style={ring(i)}>
            {child}
          </View>
        ))}
        {rest > 0 && (
          <View style={ring(shown.length)}>
            <View
              accessible
              accessibilityRole="image"
              accessibilityLabel={moreLabel ? moreLabel(rest) : `${rest} more`}
              style={{
                width: sizes[size],
                height: sizes[size],
                borderRadius: cornerRadius(size, shape),
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: colors.fill,
              }}
            >
              <RNText
                className="font-rounded-semibold"
                style={{ fontSize: fontSizes[size], lineHeight: fontSizes[size] * 1.15, color: colors['ink-2'], includeFontPadding: false }}
              >
                +{rest}
              </RNText>
            </View>
          </View>
        )}
      </View>
    </GroupContext.Provider>
  );
}
