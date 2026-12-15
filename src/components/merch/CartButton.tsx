"use client";

import { useCart } from "./CartProvider";

export default function CartButton() {
  const { cart, setOpen } = useCart();
  return (
    <button onClick={() => setOpen(true)} className="ml-auto text-sm tracking-[0.08em] text-cream/85 hover:text-cream">
      Cart ({cart?.totalQuantity ?? 0})
    </button>
  );
}
