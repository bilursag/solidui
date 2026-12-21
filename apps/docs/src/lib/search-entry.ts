import type { Platform } from './platform';

/** One entry of the ⌘K index (scripts/search-index.mjs → search-index.json). */
export type SearchEntry = {
  kind: 'heading' | 'prop';
  page: string;
  anchor: string;
  title: string;
  text: string;
  /** Set when the entry sits in one platform's content (React or React Native). */
  platform?: Platform;
};
