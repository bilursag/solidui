import * as React from 'react';
import { AccessibilityInfo, Image, Platform, Pressable, StyleSheet, View, type ViewProps } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useField, useFieldInvalid } from './input.js';
import { useHint } from './hint.js';
import { Progress } from './progress.js';
import { acceptList, addFiles, formatBytes, isImage, type FileRejectReason } from './files.js';

export type { FileRejectReason } from './files.js';
export { formatBytes } from './files.js';

/**
 * A picked file, in the shape expo-document-picker and expo-image-picker give
 * their assets: pass those straight in. On the web, `file` is the browser File.
 */
export interface PickedFile {
  uri: string;
  name: string;
  size?: number | null;
  mimeType?: string | null;
  lastModified?: number;
  file?: File;
}

export interface FileUploadLabels {
  /** The zone's call to action. Default "Choose files" ("Choose a file" with multiple off). */
  choose: string;
  /** The ✕ button's name. Default "Remove {name}". */
  remove: (name: string) => string;
  /** Names a file's progress bar. Default "Uploading {name}". */
  progress: (name: string) => string;
  /** Announced to screen readers. Default "{names} added" and "{name} removed". */
  added: (names: string[]) => string;
  removed: (name: string) => string;
}

export interface FileUploadProps extends Omit<ViewProps, 'children'> {
  /** The files (controlled). Pair it with `onValueChange`. */
  value?: PickedFile[];
  defaultValue?: PickedFile[];
  onValueChange?: (files: PickedFile[]) => void;
  /**
   * Opens the system's picker and returns what was picked (null if cancelled).
   * React Native has no picker of its own: pass one built on expo-document-picker
   * or expo-image-picker. On the web it defaults to the browser's file dialog.
   */
  pick?: (options: { multiple: boolean; accept: string[] }) => Promise<PickedFile[] | null | undefined>;
  /** File types it takes: "image/*", ".pdf", "application/pdf", comma-separated or a list. */
  accept?: string | string[];
  /** Off: it holds one file, and picking another replaces it. On by default. */
  multiple?: boolean;
  /** The most files it holds. */
  maxFiles?: number;
  /** The largest file it takes, in bytes (5 MB is 5_000_000). */
  maxSize?: number;
  /** Called for each file turned down, with why: show an error with it. */
  onReject?: (file: PickedFile, reason: FileRejectReason) => void;
  /** A line under the call to action: what it takes ("PNG or JPG, up to 5 MB"). */
  description?: string;
  /** Replaces the upload arrow in the zone. */
  icon?: React.ReactNode;
  /** How far each file has uploaded, 0–100, as a bar under its name. Null while unknown, undefined for no bar. */
  progress?: (file: PickedFile) => number | null | undefined;
  disabled?: boolean;
  invalid?: boolean;
  /** Light haptic when a file is added or removed (on by default). */
  haptics?: boolean;
  /** For the sizes ("4.2 MB" or "4,2 MB"). Default the device's. */
  locale?: string;
  /** What it says and what screen readers hear. Translate them here. */
  labels?: Partial<FileUploadLabels>;
  className?: string;
}

const web = Platform.OS === 'web';
const popIn = web ? FadeIn.duration(motion.durationFade) : ZoomIn.springify().damping(18).stiffness(320);

/** The bits of a DOM <input type="file"> it uses (this package builds without the DOM types). */
interface WebFileInput {
  type: string;
  multiple: boolean;
  accept: string;
  files: ArrayLike<File> | null;
  click(): void;
  addEventListener(type: 'change' | 'cancel', listener: () => void): void;
}

/** The browser's file dialog, for React Native Web when no `pick` is given. */
function pickOnWeb({ multiple, accept }: { multiple: boolean; accept: string[] }) {
  return new Promise<PickedFile[] | null>((resolve) => {
    const doc = (globalThis as unknown as { document: { createElement(tag: 'input'): WebFileInput } }).document;
    const input = doc.createElement('input');
    input.type = 'file';
    input.multiple = multiple;
    if (accept.length) input.accept = accept.join(',');
    input.addEventListener('change', () =>
      resolve(
        Array.from(input.files ?? []).map((file) => ({
          uri: URL.createObjectURL(file),
          name: file.name,
          size: file.size,
          mimeType: file.type || null,
          lastModified: file.lastModified,
          file,
        })),
      ),
    );
    input.addEventListener('cancel', () => resolve(null));
    input.click();
  });
}

let warned = false;

// A stable key per file object, so rows don't re-animate when one above them goes.
const fileIds = new WeakMap<PickedFile, number>();
let nextFileId = 0;
function fileKey(file: PickedFile) {
  let id = fileIds.get(file);
  if (id === undefined) fileIds.set(file, (id = nextFileId++));
  return id;
}

/** An arrow up out of a tray. */
function UploadGlyph({ color }: { color: string }) {
  return (
    <View style={styles.glyph}>
      <View style={[styles.stem, { backgroundColor: color }]} />
      <View style={[styles.head, { left: 5.3, backgroundColor: color, transform: [{ rotate: '-45deg' }] }]} />
      <View style={[styles.head, { right: 5.2, backgroundColor: color, transform: [{ rotate: '45deg' }] }]} />
      <View style={[styles.tray, { borderColor: color }]} />
    </View>
  );
}

/** A page with a folded corner. */
function FileGlyph({ color }: { color: string }) {
  return (
    <View style={[styles.page, { borderColor: color }]}>
      <View style={[styles.line, { backgroundColor: color, width: 8 }]} />
      <View style={[styles.line, { backgroundColor: color, width: 6 }]} />
    </View>
  );
}

/** An image file's preview; the file glyph for other files and images that don't load. */
function Thumbnail({ file, color }: { file: PickedFile; color: string }) {
  const [broken, setBroken] = React.useState(false);
  if (!isImage(file) || broken) return <FileGlyph color={color} />;
  return <Image source={{ uri: file.uri }} style={styles.thumb} onError={() => setBroken(true)} accessibilityIgnoresInvertColors />;
}

/** An ✕ drawn with two bars. */
function XGlyph({ color }: { color: string }) {
  return (
    <View style={styles.x}>
      <View style={[styles.bar, { backgroundColor: color, transform: [{ rotate: '45deg' }] }]} />
      <View style={[styles.bar, { backgroundColor: color, transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
}

/**
 * A zone to tap and the list of files picked, the same API as on the web (where
 * you can also drop files). Files of other types, over `maxSize`, repeats and those
 * past `maxFiles` are turned down: `onReject` says why. Each file shows as a row
 * with a preview for images, its size, an optional upload bar and an ✕.
 *
 * It picks; uploading is up to you. On iOS and Android pass `pick`:
 *
 *   pick={async ({ multiple }) => {
 *     const r = await DocumentPicker.getDocumentAsync({ multiple });
 *     return r.canceled ? null : r.assets;
 *   }}
 */
export function FileUpload({
  value: valueProp,
  defaultValue,
  onValueChange,
  pick,
  accept,
  multiple = true,
  maxFiles,
  maxSize,
  onReject,
  description,
  icon,
  progress,
  disabled = false,
  invalid,
  haptics = true,
  locale,
  labels: labelsProp,
  className,
  ...props
}: FileUploadProps) {
  const labels: FileUploadLabels = {
    choose: multiple ? 'Choose files' : 'Choose a file',
    remove: (n) => `Remove ${n}`,
    progress: (n) => `Uploading ${n}`,
    added: (names) => `${names.join(', ')} added`,
    removed: (n) => `${n} removed`,
    ...labelsProp,
  };
  const field = useField();
  const isInvalid = useFieldInvalid(invalid);
  const { colors, shadows } = useTheme();
  const { hintProps, hintNode } = useHint([description, field?.hint].filter(Boolean).join('. ') || undefined);
  const [inner, setInner] = React.useState<PickedFile[]>(defaultValue ?? []);
  const files = valueProp ?? inner;
  const [announcement, setAnnouncement] = React.useState('');
  const [busy, setBusy] = React.useState(false);

  const announce = (message: string) => {
    if (web) setAnnouncement(message);
    else AccessibilityInfo.announceForAccessibility(message);
  };

  const setFiles = (next: PickedFile[]) => {
    if (haptics) Haptics.selectionAsync().catch(() => {});
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };

  const open = async () => {
    const picker = pick ?? (web ? pickOnWeb : null);
    if (!picker) {
      if (!warned && __DEV__) {
        warned = true;
        console.warn('FileUpload: pass `pick` (with expo-document-picker or expo-image-picker) to choose files on iOS and Android.');
      }
      return;
    }
    setBusy(true);
    try {
      const picked = await picker({ multiple, accept: acceptList(accept) });
      if (!picked?.length) return;
      const { next, added, rejected } = addFiles(files, picked, { accept, maxSize, maxFiles, multiple });
      if (added.length) {
        setFiles(next);
        announce(labels.added(added.map((f) => f.name)));
      }
      // After the change, so an error set here outlives one cleared in onValueChange.
      for (const r of rejected) onReject?.(r.file, r.reason);
    } finally {
      setBusy(false);
    }
  };

  const remove = (index: number) => {
    const file = files[index];
    setFiles(files.filter((_, i) => i !== index));
    announce(labels.removed(file.name));
  };

  return (
    <View className={cx('w-full gap-3', className)} {...props}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={field?.label ? `${field.label}, ${labels.choose}` : labels.choose}
        {...hintProps}
        aria-disabled={disabled || undefined}
        aria-invalid={isInvalid || undefined}
        aria-busy={busy || undefined}
        disabled={disabled || busy}
        onPress={open}
        className={cx(
          'items-center justify-center gap-3 rounded-row border-2 border-dashed px-6 py-8',
          'bg-fill active:bg-fill-strong',
          isInvalid ? 'border-danger' : 'border-ink-3/40',
          disabled && 'opacity-45',
        )}
      >
        <View className="h-12 w-12 items-center justify-center rounded-pill bg-surface" style={{ boxShadow: shadows.soft }}>
          {icon ?? <UploadGlyph color={colors['brand-ink']} />}
        </View>
        <View className="items-center gap-1">
          <Text variant="body" weight="semibold" className="text-center text-brand-ink">
            {labels.choose}
          </Text>
          {description ? (
            <Text variant="caption" weight="medium" tone="ink-2" className="text-center">
              {description}
            </Text>
          ) : null}
        </View>
        {hintNode}
      </Pressable>
      {files.length > 0 && (
        <View className="gap-2">
          {files.map((file, i) => {
            const amount = progress?.(file);
            return (
              // Animated.View takes no className (NativeWind skips animated components): it only animates the row in.
              <Animated.View key={fileKey(file)} entering={popIn}>
                <View className="flex-row items-center gap-3 rounded-row bg-fill py-2 pl-2 pr-1.5">
                  <View
                    className="h-10 w-10 items-center justify-center overflow-hidden rounded-item bg-surface"
                    style={{ boxShadow: shadows.soft }}
                  >
                    <Thumbnail file={file} color={colors['ink-2']} />
                  </View>
                  <View className="flex-1 gap-0.5">
                    <Text variant="body-sm" weight="semibold" tone="ink" numberOfLines={1}>
                      {file.name}
                    </Text>
                    {file.size != null && (
                      <Text variant="caption" weight="medium" tone="ink-2" style={styles.tabular}>
                        {formatBytes(file.size, locale)}
                      </Text>
                    )}
                    {amount !== undefined && (
                      <Progress size="sm" value={amount} accessibilityLabel={labels.progress(file.name)} className="mt-1" />
                    )}
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={labels.remove(file.name)}
                    disabled={disabled}
                    hitSlop={4}
                    onPress={() => remove(i)}
                    className="h-9 w-9 items-center justify-center rounded-pill active:bg-fill-strong"
                  >
                    <XGlyph color={colors['ink-2']} />
                  </Pressable>
                </View>
              </Animated.View>
            );
          })}
        </View>
      )}
      {web && (
        <Text aria-live="polite" style={styles.visuallyHidden}>
          {announcement}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  glyph: { width: 22, height: 22 },
  stem: { position: 'absolute', left: 10, top: 2, width: 2.25, height: 12, borderRadius: 1.2 },
  head: { position: 'absolute', top: 2.9, width: 7.5, height: 2.25, borderRadius: 1.2 },
  tray: {
    position: 'absolute',
    left: 2,
    right: 2,
    bottom: 2,
    height: 7,
    borderWidth: 2.25,
    borderTopWidth: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  page: {
    width: 16,
    height: 20,
    borderWidth: 2,
    borderRadius: 3.5,
    borderTopRightRadius: 6,
    justifyContent: 'center',
    paddingLeft: 2,
    gap: 2.5,
  },
  line: { height: 2, borderRadius: 1 },
  thumb: { width: '100%', height: '100%' },
  tabular: { fontVariant: ['tabular-nums'] },
  x: { width: 14, height: 14, alignItems: 'center', justifyContent: 'center' },
  bar: { position: 'absolute', width: 13, height: 2, borderRadius: 1 },
  visuallyHidden: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0 },
});
