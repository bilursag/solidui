'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { cx } from '@/lib/cx';
import {
  ATTRIBUTE, DEFAULT_PLATFORM, EQUIVALENT_ATTRIBUTE, ONLY_ATTRIBUTE, createPlatformStore, hashId, parsePlatform, platformFromUrl,
  platformLabels, platforms, urlForPlatform, type AnchorInfo, type Platform,
} from '@/lib/platform';

/** The browser's store: one for the page (lib/platform.ts). */
export const platformStore = createPlatformStore({
  root: () => (typeof document === 'undefined' ? null : document.documentElement),
  storage: () => (typeof window === 'undefined' ? null : window.localStorage),
});

const serverPlatform = () => DEFAULT_PLATFORM;

/**
 * The platform shown. The server and the hydration render use React; the
 * page's content doesn't depend on this (CSS shows the right version), only
 * state such as aria-checked does, and it follows right after hydration.
 */
export function usePlatform(): Platform {
  return React.useSyncExternalStore(subscribe, platformStore.get, serverPlatform);
}

/** Changes through the store, and to the attribute itself (the inline scripts, the search). */
function subscribe(onChange: () => void) {
  const unsubscribe = platformStore.subscribe(onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [ATTRIBUTE] });
  return () => {
    unsubscribe();
    observer.disconnect();
  };
}

/** An anchor on this page: the platform whose content holds it and its counterpart (lib/platform.ts). */
export function describeAnchor(id: string): AnchorInfo | null {
  const el = document.getElementById(id);
  if (!el) return null;
  return {
    platform: parsePlatform(el.closest(`[${ONLY_ATTRIBUTE}]`)?.getAttribute(ONLY_ATTRIBUTE)),
    equivalent: el.getAttribute(EQUIVALENT_ATTRIBUTE) ?? undefined,
  };
}

/** The platform of the content a #hash points into, if it points into one platform's content. */
function hashPlatform(): Platform | undefined {
  const id = hashId(window.location.hash);
  return id ? describeAnchor(id)?.platform : undefined;
}

/**
 * The visitor picked `p`: show it, remember it, and write it into the address
 * (?platform=, with a #hash of the other platform moved to its counterpart or
 * dropped; see urlForPlatform). The entry is replaced, not added: Back still
 * leaves the page, and replacing the hash doesn't scroll.
 */
export function choosePlatform(p: Platform) {
  platformStore.set(p, { remember: true });
  const next = urlForPlatform(window.location.href, p, describeAnchor);
  const { pathname, search, hash } = window.location;
  if (next !== pathname + search + hash) window.history.replaceState(window.history.state, '', next);
}

const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

/**
 * Applies a platform named by the URL on client navigation (the inline scripts
 * only run on a full load). Runs before paint, and before the router scrolls
 * to a #hash, so the target is visible by then. Without one, the platform
 * shown stays as it was.
 */
export function PlatformSync() {
  const pathname = usePathname();
  useIsoLayoutEffect(() => {
    const apply = () => {
      const fromUrl = platformFromUrl(window.location.search, hashPlatform());
      if (fromUrl) platformStore.set(fromUrl);
      else if (!document.documentElement.hasAttribute(ATTRIBUTE)) platformStore.set(platformStore.stored() ?? DEFAULT_PLATFORM);
    };
    apply();
    window.addEventListener('hashchange', apply);
    window.addEventListener('popstate', apply);
    return () => {
      window.removeEventListener('hashchange', apply);
      window.removeEventListener('popstate', apply);
    };
  }, [pathname]);
  return null;
}

/**
 * React | React Native. A radio group: Tab reaches the selected option, the
 * arrow keys move the choice. The selected look comes from CSS on
 * [data-platform-option] (globals.css), so it is right from the first paint.
 * A choice is remembered and written into the URL (choosePlatform).
 */
export function PlatformSelector({ available = platforms, className }: { available?: readonly Platform[]; className?: string }) {
  const current = usePlatform();
  const refs = React.useRef<Partial<Record<Platform, HTMLButtonElement | null>>>({});

  if (available.length === 1) {
    return (
      <p className={cx('font-marketing text-doc-small text-ink-2', className)}>
        {platformLabels[available[0]]} only
      </p>
    );
  }

  const choose = (p: Platform, focus = false) => {
    choosePlatform(p);
    if (focus) refs.current[p]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Platform"
      className={cx('inline-flex rounded-mk-md bg-fill p-0.5 font-marketing', className)}
      onKeyDown={(e) => {
        const i = platforms.indexOf(current);
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        choose(platforms[(i + step + platforms.length) % platforms.length], true);
      }}
    >
      {platforms.map((p) => (
        <button
          key={p}
          ref={(el) => { refs.current[p] = el; }}
          type="button"
          role="radio"
          aria-checked={current === p}
          tabIndex={current === p ? 0 : -1}
          data-platform-option={p}
          onClick={() => choose(p)}
          className="h-7 rounded-mk-sm px-3 text-doc-small font-medium text-ink-2 transition-colors hover:text-ink focus-visible:focus-ring"
        >
          {platformLabels[p]}
        </button>
      ))}
    </div>
  );
}
