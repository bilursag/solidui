'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';
import { Progress } from './progress.js';
import { addFiles, formatBytes, isImage, type FileRejectReason } from './lib/files.js';

export type { FileRejectReason } from './lib/files.js';
export { formatBytes } from './lib/files.js';

export interface FileUploadLabels {
  /** The drop zone's call to action. Default "Choose files" ("Choose a file" with multiple off). */
  choose: string;
  /** After it, for a mouse; hidden on touch screens. Default "or drop them here" ("or drop it here"). */
  drop: string;
  /** The ✕ button's name. Default "Remove {name}". */
  remove: (name: string) => string;
  /** Names a file's progress bar. Default "Uploading {name}". */
  progress: (name: string) => string;
  /** Announced to screen readers. Default "{names} added" and "{name} removed". */
  added: (names: string[]) => string;
  removed: (name: string) => string;
}

export interface FileUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange' | 'children'> {
  /** The files (controlled). Pair it with `onValueChange`. */
  value?: File[];
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  /** File types it takes, as in <input accept>: "image/*", ".pdf", "application/pdf", comma-separated. */
  accept?: string;
  /** Off: it holds one file, and picking another replaces it. On by default. */
  multiple?: boolean;
  /** The most files it holds. */
  maxFiles?: number;
  /** The largest file it takes, in bytes (5 MB is 5_000_000). */
  maxSize?: number;
  /** Called for each file turned down, with why: show an error with it. */
  onReject?: (file: File, reason: FileRejectReason) => void;
  /** A line under the call to action: what it takes ("PNG or JPG, up to 5 MB"). */
  description?: React.ReactNode;
  /** Replaces the upload arrow in the drop zone. */
  icon?: React.ReactNode;
  /**
   * How far each file has uploaded, 0–100, shown as a bar under its name. Return
   * null while the amount isn't known and undefined for no bar. Uploading is up to you.
   */
  progress?: (file: File) => number | null | undefined;
  /** Sends the files with a <form>, under this name. */
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
  /** For the sizes ("4.2 MB" or "4,2 MB"). Default the browser's. */
  locale?: string;
  /** What it says and what screen readers hear. Translate them here. */
  labels?: Partial<FileUploadLabels>;
  /** The drop zone's id; inside a <Field>, the field's. */
  id?: string;
}

// A stable key per File object, so rows don't re-animate when one above them goes.
const fileIds = new WeakMap<File, number>();
let nextFileId = 0;
function fileKey(file: File) {
  let id = fileIds.get(file);
  if (id === undefined) fileIds.set(file, (id = nextFileId++));
  return id;
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-6">
      <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-5">
      <path d="M14 3H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7l-4-4Z" />
      <path d="M14 3v4h4" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden className="size-4">
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}

/** An image file's preview, while its row is on screen. */
function Thumbnail({ file }: { file: File }) {
  const image = isImage(file);
  const [url, setUrl] = React.useState<string>();
  const [broken, setBroken] = React.useState(false);
  React.useEffect(() => {
    if (!image) return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    setBroken(false);
    return () => URL.revokeObjectURL(next);
  }, [file, image]);
  return (
    <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-item bg-surface text-ink-2 shadow-soft">
      {/* An image the browser can't read (a HEIC, a broken file) shows the file icon. */}
      {url && !broken ? <img src={url} alt="" onError={() => setBroken(true)} className="size-full object-cover" /> : <FileIcon />}
    </span>
  );
}

/**
 * A drop zone and the list of files picked. Click (or Enter, or tap) to choose
 * files, or drop them on it. Files of other types, over `maxSize`, repeats and
 * those past `maxFiles` are turned down: `onReject` says why. Each file shows as a
 * row with a preview for images, its size, an optional upload bar and an ✕.
 *
 * It picks; uploading is up to you: read the files from `onValueChange`, or send
 * them with a <form> through `name`. Inside a <Field>, the label names the zone and
 * the hint and error describe it. Other props go to the wrapper.
 */
export const FileUpload = React.forwardRef<HTMLButtonElement, FileUploadProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      accept,
      multiple = true,
      maxFiles,
      maxSize,
      onReject,
      description,
      icon,
      progress,
      name,
      disabled,
      invalid,
      locale,
      labels: labelsProp,
      id,
      className,
      ...props
    },
    ref,
  ) => {
    const labels: FileUploadLabels = {
      choose: multiple ? 'Choose files' : 'Choose a file',
      drop: multiple ? 'or drop them here' : 'or drop it here',
      remove: (n) => `Remove ${n}`,
      progress: (n) => `Uploading ${n}`,
      added: (names) => `${names.join(', ')} added`,
      removed: (n) => `${n} removed`,
      ...labelsProp,
    };
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    const descriptionId = React.useId();
    const [inner, setInner] = React.useState<File[]>(defaultValue ?? []);
    const files = valueProp ?? inner;
    const [dragging, setDragging] = React.useState(false);
    const [announcement, setAnnouncement] = React.useState('');
    const zoneRef = React.useRef<HTMLButtonElement | null>(null);
    const pickerRef = React.useRef<HTMLInputElement>(null);
    const formRef = React.useRef<HTMLInputElement>(null);
    const listRef = React.useRef<HTMLUListElement>(null);

    const setFiles = (next: File[]) => {
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
    };

    const add = (incoming: File[]) => {
      if (!incoming.length) return;
      const { next, added, rejected } = addFiles(files, incoming, { accept, maxSize, maxFiles, multiple });
      if (added.length) {
        setFiles(next);
        setAnnouncement(labels.added(added.map((f) => f.name)));
      }
      // After the change, so an error set here outlives one cleared in onValueChange.
      for (const r of rejected) onReject?.(r.file, r.reason);
    };

    const remove = (index: number) => {
      const file = files[index];
      setFiles(files.filter((_, i) => i !== index));
      setAnnouncement(labels.removed(file.name));
    };

    // The <form> sends what the list holds: copy it into the named file input.
    React.useEffect(() => {
      const input = formRef.current;
      if (!input || typeof DataTransfer === 'undefined') return;
      try {
        const transfer = new DataTransfer();
        for (const file of files) transfer.items.add(file);
        input.files = transfer.files;
      } catch {
        // Old browsers can't build a FileList: the files are still in onValueChange.
      }
    }, [files, name]);

    // After a file is removed: focus the ✕ that takes its place, the one before it, or the zone.
    const focusAfterRemove = React.useRef<number | null>(null);
    React.useLayoutEffect(() => {
      const index = focusAfterRemove.current;
      if (index === null) return;
      focusAfterRemove.current = null;
      const buttons = [...(listRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="file-upload-remove"]') ?? [])];
      (buttons[Math.min(index, buttons.length - 1)] ?? zoneRef.current)?.focus();
    }, [files]);

    const canDrop = (e: React.DragEvent<HTMLButtonElement>) =>
      !e.currentTarget.disabled && [...e.dataTransfer.types].includes('Files');

    return (
      <div data-slot="file-upload" className={cn('flex w-full flex-col gap-3 font-rounded', className)} {...props}>
        <button
          ref={(el) => {
            zoneRef.current = el;
            if (typeof ref === 'function') ref(el);
            else if (ref) ref.current = el;
          }}
          type="button"
          id={id ?? field?.id}
          data-slot="file-upload-zone"
          data-dragging={dragging || undefined}
          data-invalid={isInvalid || undefined}
          disabled={disabled}
          aria-describedby={[description ? descriptionId : null, field?.describedBy].filter(Boolean).join(' ') || undefined}
          onClick={() => pickerRef.current?.click()}
          onDragEnter={(e) => {
            if (!canDrop(e)) return;
            e.preventDefault();
            setDragging(true);
          }}
          onDragOver={(e) => {
            if (!canDrop(e)) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
          }}
          onDrop={(e) => {
            setDragging(false);
            if (e.currentTarget.disabled) return;
            e.preventDefault();
            add([...e.dataTransfer.files]);
          }}
          className={cn(
            'group/zone press-spring flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-row px-6 py-8 text-center outline-none',
            'border-2 border-dashed border-ink-3/40 bg-fill',
            'hover:bg-fill-strong focus-visible:focus-ring',
            'data-dragging:border-brand data-dragging:bg-brand-tint',
            'data-invalid:border-danger',
            'disabled:pointer-events-none disabled:opacity-45',
          )}
        >
          <span
            className={cn(
              'press-spring flex size-12 items-center justify-center rounded-pill bg-surface text-brand-ink shadow-soft',
              'group-data-dragging/zone:scale-110 [&_svg]:size-6',
            )}
          >
            {icon ?? <UploadIcon />}
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-body font-semibold text-ink">
              <span className="text-brand-ink">{labels.choose}</span>
              <span className="pointer-coarse:hidden"> {labels.drop}</span>
            </span>
            {description && (
              <span id={descriptionId} className="text-caption font-medium text-ink-2">
                {description}
              </span>
            )}
          </span>
        </button>
        <input
          ref={pickerRef}
          type="file"
          tabIndex={-1}
          aria-hidden
          hidden
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            add([...(e.target.files ?? [])]);
            // So picking the same file again still fires a change.
            e.target.value = '';
          }}
        />
        {name && <input ref={formRef} type="file" name={name} multiple={multiple} tabIndex={-1} aria-hidden hidden />}
        {files.length > 0 && (
          <ul ref={listRef} data-slot="file-upload-list" className="flex flex-col gap-2">
            {files.map((file, i) => {
              const amount = progress?.(file);
              return (
                <li
                  key={fileKey(file)}
                  data-slot="file-upload-item"
                  className="flex items-center gap-3 rounded-row bg-fill py-2 pl-2 pr-1.5 animate-sui-pop-in"
                >
                  <Thumbnail file={file} />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate text-body-sm font-semibold text-ink">{file.name}</span>
                    <span className="text-caption font-medium tabular-nums text-ink-2">{formatBytes(file.size, locale)}</span>
                    {amount !== undefined && (
                      <Progress size="sm" value={amount} aria-label={labels.progress(file.name)} className="mt-1" />
                    )}
                  </span>
                  <button
                    type="button"
                    data-slot="file-upload-remove"
                    disabled={disabled}
                    aria-label={labels.remove(file.name)}
                    onClick={() => {
                      focusAfterRemove.current = i;
                      remove(i);
                    }}
                    className={cn(
                      'press-spring flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-pill text-ink-2 outline-none',
                      'hover:bg-fill-strong hover:text-ink active:scale-[var(--sui-press-icon)] focus-visible:focus-ring',
                      'disabled:pointer-events-none disabled:opacity-45',
                    )}
                  >
                    <XIcon />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <span aria-live="polite" className="sr-only">
          {announcement}
        </span>
      </div>
    );
  },
);
FileUpload.displayName = 'FileUpload';
