/**
 * FileUpload's rules: which picked or dropped files get in, and how a size reads.
 * The same file lives in @bilursag/solidui-react (src/lib/files.ts).
 */

/** Why a file was not added. */
export type FileRejectReason = 'type' | 'size' | 'duplicate' | 'max';

/** What the rules read of a file: a browser File, or a picked file on React Native. */
export interface FileInfo {
  name: string;
  size?: number | null;
  /** The MIME type, as a browser File has it. */
  type?: string | null;
  /** The MIME type, as a React Native file picker gives it. */
  mimeType?: string | null;
}

export interface FileRules {
  /** File types it takes, as in <input accept>: ".pdf", "image/*", "application/pdf", comma-separated or a list. */
  accept?: string | string[];
  /** The largest file it takes, in bytes. */
  maxSize?: number;
  /** The most files it holds. */
  maxFiles?: number;
  /** Off: it holds one file, and a new one takes its place. On by default. */
  multiple?: boolean;
}

/** The accept rule as a list of lowercase entries. */
export function acceptList(accept?: string | string[]) {
  const list = Array.isArray(accept) ? accept : (accept ?? '').split(',');
  return list.map((a) => a.trim().toLowerCase()).filter(Boolean);
}

export function mimeOf(file: FileInfo) {
  return (file.type || file.mimeType || '').toLowerCase();
}

export function isImage(file: FileInfo) {
  return mimeOf(file).startsWith('image/');
}

/** Whether a file is one of the accepted types: by extension (".pdf"), MIME family ("image/*") or MIME type. */
export function matchesAccept(file: FileInfo, accept?: string | string[]) {
  const list = acceptList(accept);
  if (!list.length) return true;
  const name = file.name.toLowerCase();
  const mime = mimeOf(file);
  return list.some((a) => {
    if (a.startsWith('.')) return name.endsWith(a);
    if (a.endsWith('/*')) return mime.startsWith(a.slice(0, -1));
    return mime === a;
  });
}

/** The same file picked twice: same name and size. */
export function sameFile(a: FileInfo, b: FileInfo) {
  return a.name === b.name && (a.size ?? null) === (b.size ?? null);
}

/**
 * Adds the incoming files that pass the rules, checked in this order: type, size,
 * repeat, then room left. With `multiple` off, the first one that passes takes the
 * place of the file there was.
 */
export function addFiles<T extends FileInfo>(files: T[], incoming: T[], { accept, maxSize, maxFiles, multiple = true }: FileRules) {
  const limit = multiple ? (maxFiles ?? Infinity) : 1;
  let next = multiple ? [...files] : files;
  const added: T[] = [];
  const rejected: { file: T; reason: FileRejectReason }[] = [];
  for (const file of incoming) {
    let reason: FileRejectReason | null = null;
    if (!matchesAccept(file, accept)) reason = 'type';
    else if (maxSize !== undefined && (file.size ?? 0) > maxSize) reason = 'size';
    else if (multiple && next.some((f) => sameFile(f, file))) reason = 'duplicate';
    else if (multiple ? next.length >= limit : added.length > 0) reason = 'max';
    if (reason) {
      rejected.push({ file, reason });
      continue;
    }
    next = multiple ? [...next, file] : [file];
    added.push(file);
  }
  return { next, added, rejected };
}

const units = ['B', 'kB', 'MB', 'GB', 'TB'];

/** A size the way a file manager shows it, in powers of 1000: "820 kB", "4.2 MB" ("4,2 MB" in Spanish). */
export function formatBytes(bytes: number, locale?: string) {
  let i = 0;
  let n = Math.max(bytes, 0);
  // 999.5 kB would round to "1000 kB": it reads as 1 MB.
  while (n >= 999.5 && i < units.length - 1) {
    n /= 1000;
    i++;
  }
  const digits = i > 0 && n < 10 ? 1 : 0;
  if (i === 0) n = Math.round(n);
  try {
    // A plain number and our own unit: Intl's "byte" reads "byte" in some languages, and Hermes may not do units.
    const num = new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(n);
    return `${num} ${units[i]}`;
  } catch {
    return `${n.toFixed(digits)} ${units[i]}`;
  }
}
