/**
 * The package manager the install commands are written for: one value shared
 * by every install command on the site, remembered in this browser.
 *
 * A tiny external store for React's useSyncExternalStore (components/code.tsx):
 * a change made in one command updates every mounted command at once, in this
 * tab and, through the storage event, in the site's other tabs. Storage may be
 * missing or refuse access (private modes, blocked cookies): the choice then
 * still applies to the open page, it just isn't remembered. No React here, so
 * it can be tested on its own (test/package-manager.test.mjs).
 */

export const packageManagers = ['npm', 'pnpm', 'yarn', 'bun'] as const;
export type PackageManager = (typeof packageManagers)[number];

/** The key the choice has always been stored under: keep it, or visitors lose their choice. */
export const STORAGE_KEY = 'solidui-pm';
/** Before a choice, and on the server: what the page renders first. */
export const DEFAULT_PACKAGE_MANAGER: PackageManager = 'npm';

const verbs: Record<PackageManager, string> = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add', bun: 'bun add' };

/** The command's verb ("pnpm add"). */
export const installVerb = (pm: PackageManager) => verbs[pm];
/** The whole command, as displayed and as copied. */
export const installCommand = (pm: PackageManager, pkg: string) => `${verbs[pm]} ${pkg}`;

/** A stored or received value, if it names a known package manager (anything else, including "toString", is ignored). */
export function parsePackageManager(value: unknown): PackageManager | undefined {
  return typeof value === 'string' && (packageManagers as readonly string[]).includes(value)
    ? (value as PackageManager)
    : undefined;
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
type StorageEventLike = { key: string | null; newValue: string | null };
type Environment = {
  /** The storage to read and write; returns null, or throws, when there is none. */
  storage: () => StorageLike | null;
  /** Subscribes to changes made in other tabs; returns the unsubscribe. */
  listen?: (onChange: (event: StorageEventLike) => void) => () => void;
};

export function createPackageManagerStore({ storage, listen }: Environment) {
  let current: PackageManager | undefined;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((l) => l());

  /** The remembered choice, if storage has a valid one. */
  const stored = (): PackageManager | undefined => {
    try {
      return parsePackageManager(storage()?.getItem(STORAGE_KEY));
    } catch {
      return undefined;
    }
  };

  let stopListening: (() => void) | undefined;
  const onStorage = (event: StorageEventLike) => {
    // key null: the other tab cleared its storage.
    if (event.key !== null && event.key !== STORAGE_KEY) return;
    const next = parsePackageManager(event.newValue) ?? DEFAULT_PACKAGE_MANAGER;
    if (next === current) return;
    current = next;
    notify();
  };

  return {
    /** The current choice. Read from storage once, then kept in memory. */
    get(): PackageManager {
      if (current === undefined) current = stored() ?? DEFAULT_PACKAGE_MANAGER;
      return current;
    },
    /** Applies a choice to every subscriber and remembers it when storage allows. */
    set(value: PackageManager) {
      const next = parsePackageManager(value);
      if (!next || next === current) return;
      current = next;
      try {
        storage()?.setItem(STORAGE_KEY, next);
      } catch {
        // Not remembered, still applied.
      }
      notify();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (listeners.size === 1) {
        // Nothing listened while no command was mounted: another tab may have
        // changed the choice since. Without storage, the choice in memory stays.
        current = stored() ?? current;
        if (listen) stopListening = listen(onStorage);
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          stopListening?.();
          stopListening = undefined;
        }
      };
    },
  };
}
