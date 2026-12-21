"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export const MAX_QTY = 10;
export const SIZES = ["XS", "S", "M", "L", "XL"] as const;
export type Size = (typeof SIZES)[number];
export const PROMO_CODE = "STRAY10";

export type CartLine = {
  id: string;
  size: Size;
  qty: number;
  name: string;
  brand: string;
  price: number;
  image: string;
};

type Ctx = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  promo: string | null;
  wishlist: string[];
  toast: string | null;
  add: (l: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (id: string, size: Size, qty: number) => void;
  remove: (id: string, size: Size) => void;
  clear: () => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  toggleWish: (id: string) => void;
  notify: (msg: string) => void;
  totals: { subtotal: number; discount: number; shipping: number; total: number };
};

const CartCtx = createContext<Ctx | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [promo, setPromo] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const l = read<CartLine[]>("stray_cart", []);
    setLines(Array.isArray(l) ? l.filter((x) => x && typeof x.id === "string" && x.qty > 0) : []);
    setPromo(read<string | null>("stray_promo", null));
    setWishlist(read<string[]>("stray_wishlist", []));
    setReady(true);
  }, []);

  useEffect(() => { if (ready) write("stray_cart", lines); }, [lines, ready]);
  useEffect(() => { if (ready) write("stray_promo", promo); }, [promo, ready]);
  useEffect(() => { if (ready) write("stray_wishlist", wishlist); }, [wishlist, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((m: string) => setToast(m), []);

  const add: Ctx["add"] = useCallback((l, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((p) => p.id === l.id && p.size === l.size);
      if (i === -1) return [...prev, { ...l, qty: Math.min(qty, MAX_QTY) }];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(next[i].qty + qty, MAX_QTY) };
      return next;
    });
  }, []);

  const setQty = useCallback((id: string, size: Size, qty: number) => {
    setLines((prev) =>
      prev.map((p) => (p.id === id && p.size === size ? { ...p, qty: Math.max(1, Math.min(qty, MAX_QTY)) } : p)),
    );
  }, []);

  const remove = useCallback((id: string, size: Size) => {
    setLines((prev) => prev.filter((p) => !(p.id === id && p.size === size)));
  }, []);

  const clear = useCallback(() => { setLines([]); setPromo(null); }, []);

  const applyPromo = useCallback((code: string) => {
    if (code.trim().toUpperCase() === PROMO_CODE) { setPromo(PROMO_CODE); return true; }
    return false;
  }, []);
  const clearPromo = useCallback(() => setPromo(null), []);

  const toggleWish = useCallback((id: string) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }, []);

  const value = useMemo<Ctx>(() => {
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const discount = promo === PROMO_CODE ? Math.round(subtotal * 10) / 100 : 0;
    const after = subtotal - discount;
    const shipping = lines.length === 0 ? 0 : after >= 250 ? 0 : 15;
    return {
      ready, lines, promo, wishlist, toast,
      count: lines.reduce((s, l) => s + l.qty, 0),
      add, setQty, remove, clear, applyPromo, clearPromo, toggleWish, notify,
      totals: { subtotal, discount, shipping, total: after + shipping },
    };
  }, [ready, lines, promo, wishlist, toast, add, setQty, remove, clear, applyPromo, clearPromo, toggleWish, notify]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
