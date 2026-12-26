import { useSyncExternalStore } from 'react'

const KEY = 'cbe-cart-v1'
let state = { items: [], open: false, last: null }

try {
  const saved = JSON.parse(localStorage.getItem(KEY))
  if (saved && Array.isArray(saved.items)) state.items = saved.items
} catch (e) {}

const subs = new Set()

function set(next) {
  state = { ...state, ...next }
  try { localStorage.setItem(KEY, JSON.stringify({ items: state.items })) } catch (e) {}
  subs.forEach((f) => f())
}

export const cart = {
  add(item) {
    const key = item.name + '|' + (item.size || '')
    const found = state.items.find((x) => x.key === key)
    const items = found
      ? state.items.map((x) => (x.key === key ? { ...x, qty: x.qty + 1 } : x))
      : [...state.items, { ...item, key, qty: 1 }]
    set({ items, last: { name: item.name, t: Date.now() } })
  },
  setQty(key, qty) {
    if (qty < 1) return cart.remove(key)
    set({ items: state.items.map((x) => (x.key === key ? { ...x, qty: Math.min(qty, 20) } : x)) })
  },
  remove(key) { set({ items: state.items.filter((x) => x.key !== key) }) },
  clear() { set({ items: [] }) },
  open(v) { set({ open: v }) },
}

export function useCart() {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); return () => subs.delete(cb) },
    () => state
  )
}