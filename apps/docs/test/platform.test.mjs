import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ATTRIBUTE, DEFAULT_PLATFORM, ONLY_ATTRIBUTE, STORAGE_KEY, bootScript, createPlatformStore, hashId, hashScript, labelWithPlatform, parsePlatform,
  platformFromUrl, urlForPlatform, withPlatform,
} from '../src/lib/platform.ts';

/** A Storage stand-in; `broken` makes every access throw, like a blocked localStorage. */
function memoryStorage(initial = {}, { broken = false } = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k) => { if (broken) throw new Error('SecurityError'); return data.has(k) ? data.get(k) : null; },
    setItem: (k, v) => { if (broken) throw new Error('QuotaExceededError'); data.set(k, String(v)); },
  };
}

function element(attrs = {}) {
  const a = new Map(Object.entries(attrs));
  return { getAttribute: (n) => (a.has(n) ? a.get(n) : null), setAttribute: (n, v) => a.set(n, String(v)) };
}

/** Runs one of the inline scripts against a fake page: a URL, storage and elements by id. */
function runScript(script, { search = '', hash = '', storage = memoryStorage(), ids = {}, root = element() } = {}) {
  const document = {
    documentElement: root,
    getElementById: (id) => ids[id] ?? null,
  };
  new Function('document', 'location', 'localStorage', 'URLSearchParams', script)(document, { search, hash }, storage, URLSearchParams);
  return root.getAttribute(ATTRIBUTE);
}

/** An element inside one platform's content (closest() finds the wrapper). */
const inside = (platform) => ({ closest: (sel) => (sel === `[${ONLY_ATTRIBUTE}]` ? element({ [ONLY_ATTRIBUTE]: platform }) : null) });
const shared = { closest: () => null };

test('parsePlatform accepts only the two platforms', () => {
  assert.equal(parsePlatform('react'), 'react');
  assert.equal(parsePlatform('native'), 'native');
  for (const v of ['React', 'web', '', null, undefined, 1]) assert.equal(parsePlatform(v), undefined);
});

test('the query beats the platform of the hash target', () => {
  assert.equal(platformFromUrl('?platform=native'), 'native');
  assert.equal(platformFromUrl('', 'native'), 'native');
  assert.equal(platformFromUrl('?platform=react', 'native'), 'react');
  assert.equal(platformFromUrl('?platform=ios', 'native'), 'native');
  assert.equal(platformFromUrl('', null), undefined);
});

test('the store shows the attribute, then the remembered choice, then React', () => {
  const root = element();
  const storage = memoryStorage();
  const store = createPlatformStore({ root: () => root, storage: () => storage });
  assert.equal(store.get(), DEFAULT_PLATFORM);
  storage.data.set(STORAGE_KEY, 'native');
  assert.equal(store.get(), 'native');
  root.setAttribute(ATTRIBUTE, 'react');
  assert.equal(store.get(), 'react');
});

test('a platform from the URL is shown, not remembered; a choice is both', () => {
  const root = element();
  const storage = memoryStorage({ [STORAGE_KEY]: 'react' });
  const store = createPlatformStore({ root: () => root, storage: () => storage });
  store.set('native');
  assert.equal(root.getAttribute(ATTRIBUTE), 'native');
  assert.equal(storage.data.get(STORAGE_KEY), 'react');
  store.set('native', { remember: true });
  assert.equal(storage.data.get(STORAGE_KEY), 'native');
});

test('subscribers hear changes only; invalid values change nothing', () => {
  const root = element({ [ATTRIBUTE]: 'react' });
  const store = createPlatformStore({ root: () => root, storage: () => memoryStorage() });
  let calls = 0;
  const off = store.subscribe(() => calls++);
  store.set('react');
  store.set('ios');
  assert.equal(calls, 0);
  store.set('native');
  assert.equal(calls, 1);
  off();
  store.set('react');
  assert.equal(calls, 1);
});

test('blocked storage still shows the platform; the server has no root', () => {
  const root = element();
  const broken = memoryStorage({}, { broken: true });
  const store = createPlatformStore({ root: () => root, storage: () => broken });
  assert.equal(store.stored(), undefined);
  assert.doesNotThrow(() => store.set('native', { remember: true }));
  assert.equal(store.get(), 'native');
  const server = createPlatformStore({ root: () => null, storage: () => null });
  assert.equal(server.get(), 'react');
  assert.doesNotThrow(() => server.set('native'));
});

test('boot script: query, then remembered, then React; storage errors are ignored', () => {
  assert.equal(runScript(bootScript), 'react');
  assert.equal(runScript(bootScript, { storage: memoryStorage({ [STORAGE_KEY]: 'native' }) }), 'native');
  assert.equal(runScript(bootScript, { search: '?platform=react', storage: memoryStorage({ [STORAGE_KEY]: 'native' }) }), 'react');
  assert.equal(runScript(bootScript, { search: '?platform=web', storage: memoryStorage({ [STORAGE_KEY]: 'junk' }) }), 'react');
  assert.equal(runScript(bootScript, { storage: memoryStorage({}, { broken: true }) }), 'react');
});

test('hash script: a target inside one platform selects it, unless the query names one', () => {
  const ids = { 'react-native-expo-nativewind-v4': inside('native'), 'web-react-tailwind-css-v4': inside('react'), usage: shared };
  const at = (hash, extra = {}) => runScript(hashScript, { hash, ids, root: element({ [ATTRIBUTE]: 'react' }), ...extra });
  assert.equal(at('#react-native-expo-nativewind-v4'), 'native');
  assert.equal(runScript(hashScript, { hash: '#web-react-tailwind-css-v4', ids, root: element({ [ATTRIBUTE]: 'native' }) }), 'react');
  assert.equal(at('#usage'), 'react', 'shared content keeps the current platform');
  assert.equal(at('#missing'), 'react');
  assert.equal(at(''), 'react');
  assert.equal(at('#react-native-expo-nativewind-v4', { search: '?platform=react' }), 'react');
});

test('hash script: a malformed or unknown hash changes nothing and does not throw', () => {
  const root = () => element({ [ATTRIBUTE]: 'native' });
  for (const hash of ['#%E0%A4%A', '#%', '#%zz', '#no-such-id', '#']) {
    assert.equal(runScript(hashScript, { hash, root: root() }), 'native', hash);
  }
  // A percent-encoded id that does exist still selects its platform.
  assert.equal(runScript(hashScript, { hash: '#caf%C3%A9', ids: { 'café': inside('react') }, root: root() }), 'react');
});

test('hashId decodes, and keeps a malformed escape as written', () => {
  assert.equal(hashId('#usage'), 'usage');
  assert.equal(hashId('usage'), 'usage');
  assert.equal(hashId('#caf%C3%A9'), 'café');
  assert.equal(hashId('#%E0%A4%A'), '%E0%A4%A');
  assert.equal(hashId(''), '');
  assert.equal(hashId('#'), '');
});

/*
 * The URL after an explicit choice (M1.7.1.1 regression: choosing React on
 * /docs/install#react-native-expo-nativewind-v4 kept the React Native anchor,
 * and a reload brought React Native back).
 */
const page = {
  // install: each guide's sections, with their counterparts where they exist.
  'web-react-tailwind-css-v4': { platform: 'react', equivalent: 'react-native-expo-nativewind-v4' },
  'react-native-expo-nativewind-v4': { platform: 'native', equivalent: 'web-react-tailwind-css-v4' },
  'web-prerequisites': { platform: 'react', equivalent: 'native-prerequisites' },
  'native-prerequisites': { platform: 'native', equivalent: 'web-prerequisites' },
  'web-configure-your-project': { platform: 'react' },
  // button: shared and one-platform sections.
  usage: {},
  'as-a-link': { platform: 'react' },
  haptics: { platform: 'native' },
  'button-prop-aschild': { platform: 'react' },
  // A counterpart named but missing from the page.
  'broken-pair': { platform: 'native', equivalent: 'not-on-the-page' },
};
const describe = (id) => page[id] ?? null;
const choose = (href, p) => urlForPlatform(`http://localhost:3100${href}`, p, describe);

test('a choice writes ?platform=, also when the URL had no query', () => {
  assert.equal(choose('/docs/button', 'native'), '/docs/button?platform=native');
  assert.equal(choose('/docs/button', 'react'), '/docs/button?platform=react');
  assert.equal(choose('/docs/button?platform=native', 'react'), '/docs/button?platform=react');
});

test('a choice keeps every other query parameter, in place', () => {
  assert.equal(choose('/docs/button?ref=newsletter&utm_source=x', 'native'), '/docs/button?ref=newsletter&utm_source=x&platform=native');
  assert.equal(choose('/docs/button?a=1&platform=react&b=2', 'native'), '/docs/button?a=1&platform=native&b=2');
  assert.equal(choose('/docs/button?q=a%20b', 'native'), '/docs/button?q=a+b&platform=native');
});

test('React Native → React on the install guide moves the anchor to the React guide (the reported bug)', () => {
  assert.equal(choose('/docs/install#react-native-expo-nativewind-v4', 'react'), '/docs/install?platform=react#web-react-tailwind-css-v4');
  assert.equal(choose('/docs/install#native-prerequisites', 'react'), '/docs/install?platform=react#web-prerequisites');
});

test('React → React Native moves it back', () => {
  assert.equal(choose('/docs/install#web-react-tailwind-css-v4', 'native'), '/docs/install?platform=native#react-native-expo-nativewind-v4');
  assert.equal(choose('/docs/install?platform=react#web-prerequisites', 'native'), '/docs/install?platform=native#native-prerequisites');
});

test('a shared section keeps its anchor', () => {
  assert.equal(choose('/docs/button#usage', 'native'), '/docs/button?platform=native#usage');
  assert.equal(choose('/docs/button?platform=native#usage', 'react'), '/docs/button?platform=react#usage');
});

test('a one-platform anchor without a counterpart is removed, nothing else', () => {
  assert.equal(choose('/docs/button#as-a-link', 'native'), '/docs/button?platform=native');
  assert.equal(choose('/docs/button?x=1#button-prop-aschild', 'native'), '/docs/button?x=1&platform=native');
  assert.equal(choose('/docs/install#web-configure-your-project', 'native'), '/docs/install?platform=native');
  assert.equal(choose('/docs/install#broken-pair', 'react'), '/docs/install?platform=react', 'a counterpart missing from the page');
});

test('an anchor of the platform being chosen stays', () => {
  assert.equal(choose('/docs/button#as-a-link', 'react'), '/docs/button?platform=react#as-a-link');
  assert.equal(choose('/docs/button#haptics', 'native'), '/docs/button?platform=native#haptics');
});

test('unknown and malformed hashes are left as they are', () => {
  assert.equal(choose('/docs/button#not-a-section', 'native'), '/docs/button?platform=native#not-a-section');
  assert.equal(choose('/docs/button#%E0%A4%A', 'native'), '/docs/button?platform=native#%E0%A4%A');
  assert.equal(choose('/docs/button#', 'native'), '/docs/button?platform=native');
});

test('after a choice the URL alone shows the chosen platform on reload, whatever the hash', () => {
  for (const [href, p] of [
    ['/docs/install#react-native-expo-nativewind-v4', 'react'],
    ['/docs/install#web-react-tailwind-css-v4', 'native'],
    ['/docs/button#as-a-link', 'native'],
    ['/docs/button?platform=native#haptics', 'react'],
  ]) {
    const next = new URL(choose(href, p), 'http://localhost:3100');
    const hash = hashId(next.hash);
    assert.equal(platformFromUrl(next.search, hash ? describe(hash)?.platform : null), p, href);
    // And before the first paint: the boot script, then the hash script, with the opposite choice remembered.
    const root = element();
    const storage = memoryStorage({ [STORAGE_KEY]: p === 'react' ? 'native' : 'react' });
    const ids = Object.fromEntries(Object.entries(page).map(([id, v]) => [id, v.platform ? inside(v.platform) : shared]));
    runScript(bootScript, { search: next.search, hash: next.hash, storage, root });
    assert.equal(runScript(hashScript, { search: next.search, hash: next.hash, ids, root }), p, href);
  }
});

test('a shared link shows its platform without touching the preference', () => {
  for (const stored of [undefined, 'react']) {
    const storage = memoryStorage(stored ? { [STORAGE_KEY]: stored } : {});
    assert.equal(runScript(bootScript, { search: '?platform=native', storage }), 'native');
    assert.equal(storage.data.get(STORAGE_KEY), stored);
  }
});

test('withPlatform builds a result link on a platform; labelWithPlatform names it', () => {
  assert.equal(withPlatform('/docs/install#native-prerequisites', 'native'), '/docs/install?platform=native#native-prerequisites');
  assert.equal(withPlatform('/docs/button?platform=react#haptics', 'native'), '/docs/button?platform=native#haptics');
  assert.equal(labelWithPlatform('Install', 'react'), 'Install · React');
  assert.equal(labelWithPlatform('Install', 'native'), 'Install · React Native');
  assert.equal(labelWithPlatform('Button'), 'Button');
});

test('the inline scripts stay ES5 (no arrows, let/const or template literals)', () => {
  for (const s of [bootScript, hashScript]) {
    assert.doesNotMatch(s, /=>|\blet\b|\bconst\b|`/);
    assert.doesNotThrow(() => new Function(s));
  }
});
