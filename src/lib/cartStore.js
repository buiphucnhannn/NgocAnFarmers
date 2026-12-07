/**
 * Kho giỏ hàng tối giản đồng bộ với localStorage, dùng cùng useSyncExternalStore.
 * Mỗi dòng: { slug, qty }.
 */
const KEY = "ngocan-cart-v1";
const EMPTY = [];
let lines = null;
const listeners = new Set();

function load() {
  if (lines !== null) return lines;
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    lines = Array.isArray(saved) ? saved : [];
  } catch {
    lines = [];
  }
  return lines;
}

function commit(next) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(listener) {
    listeners.add(listener);
    const onStorage = (e) => {
      if (e.key === KEY) {
        lines = null;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot: () => load(),
  getServerSnapshot: () => EMPTY,
  add(slug, qty = 1) {
    const cur = load();
    const found = cur.find((l) => l.slug === slug);
    commit(found ? cur.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...cur, { slug, qty }]);
  },
  update(slug, qty) {
    const cur = load();
    commit(qty <= 0 ? cur.filter((l) => l.slug !== slug) : cur.map((l) => (l.slug === slug ? { ...l, qty } : l)));
  },
  remove(slug) {
    commit(load().filter((l) => l.slug !== slug));
  },
  clear() {
    commit([]);
  },
};

/** Cờ "đã chạy trên trình duyệt" — tránh lệch nội dung khi hydrate. */
const noop = () => () => {};
export const clientFlag = {
  subscribe: noop,
  getSnapshot: () => true,
  getServerSnapshot: () => false,
};

/** Ngày hôm nay dạng YYYY-MM-DD (chỉ phía trình duyệt). */
export const todayStore = {
  subscribe: noop,
  getSnapshot: () => {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  },
  getServerSnapshot: () => "",
};
