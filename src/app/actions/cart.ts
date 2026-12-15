"use server";

import { shopifyFetch, type Money } from "@/lib/shopify";

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    image: { url: string; altText: string | null } | null;
    product: { title: string };
  };
};
export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: { nodes: CartLine[] };
};

const CART = /* GraphQL */ `
  fragment CartFields on Cart {
    id checkoutUrl totalQuantity
    cost { subtotalAmount { amount currencyCode } }
    lines(first: 50) {
      nodes {
        id quantity
        cost { totalAmount { amount currencyCode } }
        merchandise { ... on ProductVariant { id title image { url altText } product { title } } }
      }
    }
  }
`;

const isId = (v: unknown, kind: string) => typeof v === "string" && v.startsWith(`gid://shopify/${kind}/`) && v.length < 300;
const qty = (n: unknown) => (Number.isInteger(n) && (n as number) >= 0 && (n as number) <= 20 ? (n as number) : 1);

export async function getCart(cartId: string): Promise<Cart | null> {
  if (!isId(cartId, "Cart")) return null;
  const data = await shopifyFetch<{ cart: Cart | null }>(`${CART} query($id: ID!) { cart(id: $id) { ...CartFields } }`, { id: cartId });
  return data.cart;
}

export async function addToCart(cartId: string | null, variantId: string, quantity = 1): Promise<Cart> {
  if (!isId(variantId, "ProductVariant")) throw new Error("Bad variant");
  const lines = [{ merchandiseId: variantId, quantity: qty(quantity) }];
  if (cartId && isId(cartId, "Cart")) {
    const data = await shopifyFetch<{ cartLinesAdd: { cart: Cart | null } }>(
      `${CART} mutation($id: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $id, lines: $lines) { cart { ...CartFields } } }`,
      { id: cartId, lines },
    );
    if (data.cartLinesAdd.cart) return data.cartLinesAdd.cart;
  }
  const data = await shopifyFetch<{ cartCreate: { cart: Cart } }>(
    `${CART} mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { ...CartFields } } }`,
    { lines },
  );
  return data.cartCreate.cart;
}

export async function updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart | null> {
  if (!isId(cartId, "Cart") || !isId(lineId, "CartLine")) return null;
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: Cart | null } }>(
    `${CART} mutation($id: ID!, $lines: [CartLineUpdateInput!]!) { cartLinesUpdate(cartId: $id, lines: $lines) { cart { ...CartFields } } }`,
    { id: cartId, lines: [{ id: lineId, quantity: qty(quantity) }] },
  );
  return data.cartLinesUpdate.cart;
}
