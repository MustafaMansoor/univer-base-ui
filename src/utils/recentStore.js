const KEY = 'univer_recent_json';
const MAX = 8;

const toEntry = (item) =>
  typeof item === 'string'
    ? { id: item, name: item, snapshot: null, updatedAt: 0 }
    : item;

const makeId = () =>
  (globalThis.crypto?.randomUUID?.() ?? `r-${Date.now()}-${Math.random()}`);

export const getRecent = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.map(toEntry) : [];
  } catch {
    return [];
  }
};

export const getRecentById = (id) => getRecent().find((x) => x.id === id) || null;

export const pushRecent = (name, snapshot) => {
  const entry = { id: makeId(), name, snapshot, updatedAt: Date.now() };
  const items = [entry, ...getRecent().filter((x) => x.name !== name)].slice(0, MAX);
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
};
