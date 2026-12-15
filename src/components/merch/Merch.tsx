import { getProducts } from "@/lib/shopify";
import ProductCard from "./ProductCard";

export default async function Merch() {
  const products = await getProducts();
  // Hidden until the Shopify token is set in Vercel and products are published to Headless.
  if (products.length === 0) return null;
  return (
    <section id="goods" className="scroll-mt-20 bg-night px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-title text-5xl leading-none md:text-6xl">Merch</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
