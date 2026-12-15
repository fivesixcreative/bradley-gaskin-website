"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useCart } from "./CartProvider";

const money = (m: { amount: string; currencyCode: string }) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: m.currencyCode }).format(Number(m.amount));

export default function CartDrawer() {
  const { cart, open, setOpen, update, pending, error } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const lines = cart?.lines.nodes ?? [];

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog" aria-modal="true" aria-label="Your cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#17110c] text-cream shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="text-xl font-semibold">Your cart</h2>
          <button onClick={() => setOpen(false)} className="text-cream/70 hover:text-cream" aria-label="Close cart">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 && <p className="mt-8 text-center text-cream/60">Your cart is empty.</p>}
          <ul className="space-y-5">
            {lines.map((l) => (
              <li key={l.id} className="flex gap-4">
                {l.merchandise.image && (
                  <Image src={l.merchandise.image.url} alt={l.merchandise.image.altText ?? l.merchandise.product.title} width={80} height={80} className="h-20 w-20 rounded-md bg-white object-cover" />
                )}
                <div className="flex-1">
                  <p className="font-semibold">{l.merchandise.product.title}</p>
                  {l.merchandise.title !== "Default Title" && <p className="text-sm text-cream/60">{l.merchandise.title}</p>}
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-white/20">
                      <button disabled={pending} onClick={() => update(l.id, l.quantity - 1)} className="px-3 py-1" aria-label="One less">−</button>
                      <span className="w-6 text-center text-sm">{l.quantity}</span>
                      <button disabled={pending} onClick={() => update(l.id, l.quantity + 1)} className="px-3 py-1" aria-label="One more">+</button>
                    </div>
                    <button disabled={pending} onClick={() => update(l.id, 0)} className="text-sm text-cream/50 underline hover:text-cream">Remove</button>
                  </div>
                </div>
                <p className="text-sm">{money(l.cost.totalAmount)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-white/10 px-6 py-5">
          {error && <p className="mb-3 text-sm text-rust">{error}</p>}
          {cart && lines.length > 0 && (
            <>
              <div className="mb-4 flex justify-between text-lg"><span>Subtotal</span><span>{money(cart.cost.subtotalAmount)}</span></div>
              <a href={cart.checkoutUrl} className="block rounded-full bg-gold py-3 text-center font-semibold text-ink">Check out</a>
              <p className="mt-2 text-center text-xs text-cream/50">Shipping and taxes are calculated at checkout.</p>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
