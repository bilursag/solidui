/**
 * The platform a docs page is written for: React (the web) or React Native.
 *
 * The page renders both versions; CSS shows the one named by
 * `data-docs-platform` on <html> (app/globals.css). That attribute is the
 * current value. It is set:
 * - before the first paint, by two inline scripts (bootScript, hashScript):
 *   the URL first (?platform=native, or a #hash inside one platform's
 *   content), then the remembered choice, then React;
 * - on client navigation, from the new URL when it names a platform
 *   (otherwise the current value stays, so moving between pages keeps it);
 * - by the selector, which also remembers the choice and writes it into the
 *   URL (urlForPlatform), so a reload or a copied link shows it.
 * A platform taken from the URL applies to the page without replacing the
 * remembered choice: a shared link doesn't change a visitor's preference.
 *
 * No React here, so it can be tested on its own (test/platform.test.mjs).
 */

export const platforms = ['react', 'native'] as const;
export type Platform = (typeof platforms)[number];

export const platformLabels: Record<Platform, string> = { react: 'React', native: 'React Native' };

/**
 * A page's name with the platform its content belongs to, as the search shows
 * where a result is: two guides with the same step ("Check the prerequisites")
 * read "Install · React" and "Install · React Native". Shared content: the name alone.
 */
export function labelWithPlatform(label: string, platform?: Platform): string {
  return platform ? `${label} · ${platformLabels[platform]}` : label;
}

export const DEFAULT_PLATFORM: Platform = 'react';
export const STORAGE_KEY = 'solidui-platform';
export const QUERY_PARAM = 'platform';
export const ATTRIBUTE = 'data-docs-platform';
/** On an element whose content belongs to one platform. */
export const ONLY_ATTRIBUTE = 'data-platform-only';

export function parsePlatform(value: unknown): Platform | undefined {
  return value === 'react' || value === 'native' ? value : undefined;
}

/**
 * On an anchor inside one platform's content: the id of the same place in the
 * other platform's content (the React install guide's prerequisites and the
 * React Native one's, say). Switching platform moves the #hash there.
 */
export const EQUIVALENT_ATTRIBUTE = 'data-platform-equivalent';

/** What the URL says: ?platform= first, then the platform of the content the #hash points into. */
export function platformFromUrl(search: string, hashPlatform?: string | null): Platform | undefined {
  return parsePlatform(new URLSearchParams(search).get(QUERY_PARAM)) ?? parsePlatform(hashPlatform);
}

/** The id a #hash names, decoded; a malformed escape (#%E0%A4%A) is used as written instead of throwing. */
export function hashId(hash: string): string {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/** What the page knows about an anchor: the platform whose content holds it, and its counterpart. Null when no element has that id. */
export type AnchorInfo = { platform?: Platform; equivalent?: string };
export type DescribeAnchor = (id: string) => AnchorInfo | null;

/**
 * The URL after the visitor picks `platform`, as path + query + hash:
 * - ?platform= set to it, every other query parameter kept in place;
 * - a #hash in shared content (or one the page doesn't have) kept;
 * - a #hash in the other platform's content replaced by its counterpart when
 *   the page has one, otherwise removed (it would point at hidden content, and
 *   on reload it would no longer say which platform to show anyway).
 */
export function urlForPlatform(href: string, platform: Platform, describe: DescribeAnchor): string {
  const url = new URL(href);
  url.searchParams.set(QUERY_PARAM, platform);
  const id = hashId(url.hash);
  const info = id ? describe(id) : null;
  if (info?.platform && info.platform !== platform) {
    const target = info.equivalent ? describe(info.equivalent) : null;
    url.hash = target && (!target.platform || target.platform === platform) ? `#${encodeURIComponent(info.equivalent!)}` : '';
  }
  return url.pathname + url.search + url.hash;
}

/** Path + query + hash of a URL with ?platform= set: a link (a search result) that opens the page on that platform. */
export function withPlatform(href: string, platform: Platform, origin = 'http://x'): string {
  const url = new URL(href, origin);
  url.searchParams.set(QUERY_PARAM, platform);
  return url.pathname + url.search + url.hash;
}

/**
 * Runs in <head>-time, before the page's content: ?platform=, then the
 * remembered choice, then React. Kept dependency-free and ES5.
 */
export const bootScript = `(function(){try{var d=document.documentElement,v=null,q=new URLSearchParams(location.search).get('${QUERY_PARAM}');if(q==='react'||q==='native')v=q;if(!v){try{var s=localStorage.getItem('${STORAGE_KEY}');if(s==='react'||s==='native')v=s}catch(e){}}d.setAttribute('${ATTRIBUTE}',v||'${DEFAULT_PLATFORM}')}catch(e){}})()`;

/**
 * Runs right after the page's content: a #hash that points into one
 * platform's content selects that platform, unless ?platform= said otherwise.
 */
export const hashScript = `(function(){try{var h=location.hash.slice(1);try{h=decodeURIComponent(h)}catch(e){}if(!h)return;var q=new URLSearchParams(location.search).get('${QUERY_PARAM}');if(q==='react'||q==='native')return;var e=document.getElementById(h),o=e&&e.closest('[${ONLY_ATTRIBUTE}]');if(o)document.documentElement.setAttribute('${ATTRIBUTE}',o.getAttribute('${ONLY_ATTRIBUTE}'))}catch(e){}})()`;

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
type Environment = {
  /** Reads and writes the attribute on <html>; null on the server. */
  root: () => { getAttribute(name: string): string | null; setAttribute(name: string, value: string): void } | null;
  storage: () => StorageLike | null;
};

export function createPlatformStore({ root, storage }: Environment) {
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((l) => l());
  const stored = (): Platform | undefined => {
    try {
      return parsePlatform(storage()?.getItem(STORAGE_KEY));
    } catch {
      return undefined;
    }
  };

  return {
    /** The platform shown now (the attribute), else the remembered one, else React. */
    get(): Platform {
      return parsePlatform(root()?.getAttribute(ATTRIBUTE)) ?? stored() ?? DEFAULT_PLATFORM;
    },
    /** The remembered choice, if any. */
    stored,
    /**
     * Shows `value`. `remember`: the visitor chose it (the selector), so it is
     * also stored; a platform from the URL is shown without being stored.
     */
    set(value: Platform, { remember = false }: { remember?: boolean } = {}) {
      const next = parsePlatform(value);
      if (!next) return;
      const el = root();
      const changed = el?.getAttribute(ATTRIBUTE) !== next;
      el?.setAttribute(ATTRIBUTE, next);
      if (remember) {
        try {
          storage()?.setItem(STORAGE_KEY, next);
        } catch {
          // Not remembered, still shown.
        }
      }
      if (changed) notify();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
