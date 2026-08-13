/**
 * Cart/commerce shapes are deliberately decoupled from the catalog schema —
 * a "sellable" is the minimal projection either a Product or the
 * DiscoverySet reduces to. This is what CommerceProvider implementations
 * (demo/localStorage today, Shopify/Stripe later) actually operate on.
 */
export type SellableKind = "product" | "discovery-set";

export interface SellableItem {
  slug: string;
  kind: SellableKind;
  name: string;
  claim: string;
  price: number;
  currency: "EUR";
  size: string;
  image: string;
  imageAlt: string;
  stock: number;
}

export interface CartLine {
  item: SellableItem;
  quantity: number;
}

export interface CartTotals {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  freeShippingRemaining: number;
  itemCount: number;
}

export interface RedemptionResult {
  ok: boolean;
  message: string;
}

/**
 * Adapter boundary for commerce. `DemoCommerceProvider` (src/lib/commerce)
 * implements this against localStorage with no external calls. A future
 * ShopifyCommerceProvider / StripeCommerceProvider can implement the same
 * interface — see README for the integration notes.
 */
export interface CommerceProvider {
  getSellable(slug: string): SellableItem | undefined;
  listSellables(): SellableItem[];
}
