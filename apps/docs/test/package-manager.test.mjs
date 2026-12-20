import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PACKAGE_MANAGER, STORAGE_KEY, createPackageManagerStore, installCommand, packageManagers, parsePackageManager,
} from '../src/lib/package-manager.ts';

/** A Storage stand-in; `broken` makes every access throw, like a blocked localStorage. */
function memoryStorage(initial = {}, { broken = false } = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k) => { if (broken) throw new Error('SecurityError'); return data.has(k) ? data.get(k) : null; },
    setItem: (k, v) => { if (broken) throw new Error('QuotaExceededError'); data.set(k, String(v)); },
  };
}

/** Tabs sharing one storage: a write in one fires the storage event in the others, as browsers do. */
function tabs(storage, count = 2) {
  const handlers = Array.from({ length: count }, () => new Set());
  return handlers.map((own, i) => createPackageManagerStore({
    storage: () => ({
      getItem: storage.getItem,
      setItem: (k, v) => {
        storage.setItem(k, v);
        handlers.forEach((h, j) => j !== i && h.forEach((fn) => fn({ key: k, newValue: v })));
      },
    }),
    listen: (fn) => { own.add(fn); return () => own.delete(fn); },
  }));
}

test('the storage key and default stay as visitors already have them', () => {
  assert.equal(STORAGE_KEY, 'solidui-pm');
  assert.equal(DEFAULT_PACKAGE_MANAGER, 'npm');
  assert.deepEqual([...packageManagers], ['npm', 'pnpm', 'yarn', 'bun']);
});

test('installCommand writes each manager’s verb', () => {
  assert.equal(installCommand('npm', 'x'), 'npm install x');
  assert.equal(installCommand('pnpm', 'x'), 'pnpm add x');
  assert.equal(installCommand('yarn', 'x'), 'yarn add x');
  assert.equal(installCommand('bun', 'x'), 'bun add x');
});

test('parsePackageManager accepts only known names', () => {
  for (const pm of packageManagers) assert.equal(parsePackageManager(pm), pm);
  for (const bad of ['toString', '__proto__', 'constructor', 'NPM', ' npm', '', null, undefined, 1, {}]) {
    assert.equal(parsePackageManager(bad), undefined, String(bad));
  }
});

test('reads the remembered choice, and ignores an invalid one', () => {
  assert.equal(createPackageManagerStore({ storage: () => memoryStorage({ [STORAGE_KEY]: 'bun' }) }).get(), 'bun');
  assert.equal(createPackageManagerStore({ storage: () => memoryStorage({ [STORAGE_KEY]: 'toString' }) }).get(), 'npm');
  assert.equal(createPackageManagerStore({ storage: () => memoryStorage() }).get(), 'npm');
  assert.equal(createPackageManagerStore({ storage: () => null }).get(), 'npm', 'on the server');
});

test('a choice reaches every subscriber at once and is remembered', () => {
  const storage = memoryStorage();
  const store = createPackageManagerStore({ storage: () => storage });
  const seen = [];
  const offA = store.subscribe(() => seen.push(['hero', store.get()]));
  store.subscribe(() => seen.push(['cta', store.get()]));
  store.set('pnpm');
  assert.deepEqual(seen, [['hero', 'pnpm'], ['cta', 'pnpm']]);
  assert.equal(storage.data.get(STORAGE_KEY), 'pnpm');
  offA();
  store.set('yarn');
  assert.deepEqual(seen.at(-1), ['cta', 'yarn']);
  assert.equal(seen.length, 3, 'an unsubscribed command hears nothing');
});

test('setting the same or an unknown value notifies no one', () => {
  const store = createPackageManagerStore({ storage: () => memoryStorage({ [STORAGE_KEY]: 'npm' }) });
  let calls = 0;
  store.subscribe(() => calls++);
  store.set('npm');
  store.set('deno');
  assert.equal(calls, 0);
  assert.equal(store.get(), 'npm');
});

test('without storage the choice still applies to the open page', () => {
  const store = createPackageManagerStore({ storage: () => memoryStorage({}, { broken: true }) });
  let calls = 0;
  store.subscribe(() => calls++);
  assert.equal(store.get(), 'npm');
  store.set('bun');
  assert.equal(store.get(), 'bun');
  assert.equal(calls, 1);
  const throwing = createPackageManagerStore({ storage: () => { throw new Error('SecurityError'); } });
  throwing.set('yarn');
  assert.equal(throwing.get(), 'yarn');
});

test('other tabs follow through the storage event', () => {
  const [a, b] = tabs(memoryStorage());
  let heard = 0;
  b.subscribe(() => heard++);
  a.subscribe(() => {});
  a.set('bun');
  assert.equal(b.get(), 'bun');
  assert.equal(heard, 1);
});

test('the storage event ignores other keys and invalid values, and a cleared storage resets', () => {
  let fire;
  const store = createPackageManagerStore({
    storage: () => memoryStorage({ [STORAGE_KEY]: 'yarn' }),
    listen: (fn) => { fire = fn; return () => { fire = undefined; }; },
  });
  let calls = 0;
  const off = store.subscribe(() => calls++);
  assert.equal(store.get(), 'yarn');
  fire({ key: 'theme', newValue: 'dark' });
  assert.equal(calls, 0);
  fire({ key: STORAGE_KEY, newValue: 'toString' });
  assert.equal(store.get(), 'npm', 'an invalid value falls back to the default');
  fire({ key: null, newValue: null });
  assert.equal(store.get(), 'npm');
  off();
  assert.equal(fire, undefined, 'the last unsubscribe stops listening');
});

test('a command mounted later picks up a change another tab made meanwhile', () => {
  const storage = memoryStorage({ [STORAGE_KEY]: 'npm' });
  const store = createPackageManagerStore({ storage: () => storage, listen: () => () => {} });
  const off = store.subscribe(() => {});
  assert.equal(store.get(), 'npm');
  off();
  storage.data.set(STORAGE_KEY, 'pnpm'); // another tab, while nothing here listened
  store.subscribe(() => {});
  assert.equal(store.get(), 'pnpm');
});
