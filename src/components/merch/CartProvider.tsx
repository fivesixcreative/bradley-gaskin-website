"use client";

import { createContext, useCallback, useContext, useEffect, useState, useTransition } from "react";
import { addToCart, getCart, updateLine, type Cart } from "@/app/actions/cart";

type CartCtx = {
  cart: Cart | null;
  open: boolean;
  pending: boolean;
  error: string | null;
  setOpen: (o: boolean) => void;
  add: (variantId: string) => void;
  update: (lineId: string, qty: number) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "bg-cart-id";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  // Pick the cart back up if they come back later.
  useEffect(() => {
    const id = localStorage.getItem(KEY);
    if (id) getCart(id).then((c) => (c ? setCart(c) : localStorage.removeItem(KEY))).catch(() => {});
  }, []);

  const save = (c: Cart | null) => {
    setCart(c);
    if (c) localStorage.setItem(KEY, c.id);
  };

  const add = useCallback((variantId: string) => {
    setError(null);
    start(async () => {
      try {
        save(await addToCart(cart?.id ?? null, variantId, 1));
        setOpen(true);
      } catch {
        setError("Couldn't add that to your cart. Please try again.");
      }
    });
  }, [cart?.id]);

  const update = useCallback((lineId: string, qty: number) => {
    if (!cart) return;
    start(async () => {
      try {
        save(await updateLine(cart.id, lineId, qty));
      } catch {
        setError("Couldn't update your cart. Please try again.");
      }
    });
  }, [cart]);

  return <Ctx.Provider value={{ cart, open, pending, error, setOpen, add, update }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
