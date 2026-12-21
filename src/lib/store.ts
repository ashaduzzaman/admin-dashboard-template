// A list kept in memory for the demo. It outlives page changes and is lost on
// reload. To use a real API, replace the hooks that read these stores.

export interface Store<T extends { id: string }> {
  get: () => T[];
  /** The starting rows, used for the server render. */
  initial: () => T[];
  subscribe: (listener: () => void) => () => void;
  add: (item: T) => void;
  update: (id: string, changes: Partial<T>) => void;
  remove: (id: string) => void;
}

export function createStore<T extends { id: string }>(seed: T[]): Store<T> {
  let items = seed;
  const listeners = new Set<() => void>();

  function set(next: T[]) {
    items = next;
    listeners.forEach((listener) => listener());
  }

  return {
    get: () => items,
    initial: () => seed,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    add: (item) => set([item, ...items]),
    update: (id, changes) =>
      set(items.map((item) => (item.id === id ? { ...item, ...changes } : item))),
    remove: (id) => set(items.filter((item) => item.id !== id)),
  };
}

/** The next number after the highest one used, e.g. "ORD-1043". */
export function nextId(items: { id: string }[], prefix: string) {
  const numbers = items.map((item) => Number(item.id.slice(prefix.length)) || 0);
  return `${prefix}${Math.max(0, ...numbers) + 1}`;
}
