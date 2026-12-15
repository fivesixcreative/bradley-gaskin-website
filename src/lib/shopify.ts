import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { site } from "@/content/site";

const API_VERSION = "2026-04";
const ENDPOINT = `https://${site.shopify.storeDomain}/api/${API_VERSION}/graphql.json`;

export const hasShopify = () => Boolean(process.env.SHOPIFY_STOREFRONT_TOKEN);

export async function shopifyFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
  if (!token) throw new Error("SHOPIFY_STOREFRONT_TOKEN is not set");
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`Shopify: ${res.status} ${JSON.stringify(json.errors ?? json)}`);
  return json.data as T;
}

export type Money = { amount: string; currencyCode: string };
export type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: { name: string; value: string }[];
  image: { url: string; altText: string | null } | null;
};
export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  availableForSale: boolean;
  featuredImage: { url: string; altText: string | null; width: number; height: number } | null;
  priceRange: { minVariantPrice: Money };
  options: { name: string; values: string[] }[];
  variants: { nodes: Variant[] };
};

const PRODUCTS = /* GraphQL */ `
  query Products {
    products(first: 50, sortKey: BEST_SELLING) {
      nodes {
        id handle title description availableForSale
        featuredImage { url altText width height }
        priceRange { minVariantPrice { amount currencyCode } }
        options { name values }
        variants(first: 100) {
          nodes {
            id title availableForSale
            price { amount currencyCode }
            selectedOptions { name value }
            image { url altText }
          }
        }
      }
    }
  }
`;

// Only products published to the Headless channel and set to Active come back here.
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  if (!hasShopify()) return [];
  try {
    const data = await shopifyFetch<{ products: { nodes: Product[] } }>(PRODUCTS);
    return data.products.nodes;
  } catch (e) {
    console.error(e);
    return [];
  }
}

export const formatMoney = (m: Money) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: m.currencyCode }).format(Number(m.amount));
