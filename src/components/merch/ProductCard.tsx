"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/shopify";
import { useCart } from "./CartProvider";

const money = (m: { amount: string; currencyCode: string }) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: m.currencyCode }).format(Number(m.amount));

export default function ProductCard({ product }: { product: Product }) {
  const { add, pending } = useCart();
  const realOptions = product.options.filter((o) => !(o.name === "Title" && o.values[0] === "Default Title"));
  const firstAvailable = product.variants.nodes.find((v) => v.availableForSale) ?? product.variants.nodes[0];
  const [picked, setPicked] = useState<Record<string, string>>(
    Object.fromEntries(firstAvailable?.selectedOptions.map((o) => [o.name, o.value]) ?? []),
  );

  const variant = useMemo(
    () => product.variants.nodes.find((v) => v.selectedOptions.every((o) => picked[o.name] === o.value)),
    [picked, product.variants.nodes],
  );
  const image = variant?.image ?? product.featuredImage;
  const soldOut = !variant?.availableForSale;

  return (
    <article className="flex flex-col rounded-2xl bg-[#1d150e] p-4">
      {image && (
        <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
          <Image src={image.url} alt={image.altText ?? product.title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
      <h3 className="mt-4 text-lg font-semibold leading-snug">{product.title}</h3>
      <p className="mt-1 text-gold">{money(variant?.price ?? product.priceRange.minVariantPrice)}</p>

      {realOptions.map((opt) => (
        <fieldset key={opt.name} className="mt-3">
          <legend className="mb-1 text-xs uppercase tracking-widest text-cream/50">{opt.name}</legend>
          <div className="flex flex-wrap gap-2">
            {opt.values.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setPicked((p) => ({ ...p, [opt.name]: val }))}
                aria-pressed={picked[opt.name] === val}
                className={`rounded-full border px-3 py-1 text-sm ${picked[opt.name] === val ? "border-gold bg-gold text-ink" : "border-white/25 text-cream/85 hover:border-cream"}`}
              >
                {val}
              </button>
            ))}
          </div>
        </fieldset>
      ))}

      <button
        disabled={!variant || soldOut || pending}
        onClick={() => variant && add(variant.id)}
        className="mt-5 rounded-full bg-gold py-3 font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        {!variant ? "Unavailable" : soldOut ? "Sold out" : pending ? "Adding…" : "Add to cart"}
      </button>
    </article>
  );
}
