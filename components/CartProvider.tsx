"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { id: string; name: string; img: string; price: number; pack: string; qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (item: Omit<CartItem, "qty">) => void;
  changeQty: (index: number, delta: number) => void;
  remove: (index: number) => void;
};

const KEY = "site-cart";
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  // Load the saved cart after hydration so server and client render the same markup.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setItems(saved);
    } catch {}
  }, []);

  const save = useCallback((next: CartItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const add = useCallback(
    (item: Omit<CartItem, "qty">) => {
      const next = items.map((x) => ({ ...x }));
      const found = next.find((x) => x.id === item.id && x.pack === item.pack);
      if (found) found.qty++;
      else next.push({ ...item, qty: 1 });
      save(next);
      setOpen(true);
    },
    [items, save]
  );

  const changeQty = useCallback(
    (index: number, delta: number) => {
      const next = items.map((x) => ({ ...x }));
      next[index].qty += delta;
      if (next[index].qty < 1) next.splice(index, 1);
      save(next);
    },
    [items, save]
  );

  const remove = useCallback((index: number) => save(items.filter((_, i) => i !== index)), [items, save]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => {
    let count = 0;
    let total = 0;
    items.forEach((it) => {
      count += it.qty;
      total += it.qty * it.price;
    });
    return { items, count, total, open, setOpen, add, changeQty, remove };
  }, [items, open, add, changeQty, remove]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
