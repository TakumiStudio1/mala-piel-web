import { products } from "@/data/products";
import { discoverySet } from "@/data/discovery-set";
import type { CommerceProvider, SellableItem } from "@/types/commerce";
import type { Product } from "@/types/product";

export function productToSellable(product: Product): SellableItem {
  return {
    slug: product.slug,
    kind: "product",
    name: product.name,
    claim: product.claim,
    price: product.price,
    currency: product.currency,
    size: product.size,
    image: product.images.hero,
    imageAlt: product.images.heroAlt,
    stock: product.stock,
  };
}

function discoverySetToSellable(): SellableItem {
  return {
    slug: discoverySet.slug,
    kind: "discovery-set",
    name: discoverySet.name,
    claim: discoverySet.claim,
    price: discoverySet.price,
    currency: discoverySet.currency,
    size: discoverySet.size,
    image: discoverySet.images.hero,
    imageAlt: discoverySet.images.heroAlt,
    stock: discoverySet.stock,
  };
}

/**
 * Demo commerce provider — reads the local typed catalog, no network calls.
 * Works out of the box with zero credentials. To connect a real backend,
 * implement `CommerceProvider` against Shopify Storefront API or Stripe
 * Checkout and swap the export below (see README "Conectar Shopify/Stripe").
 */
class DemoCommerceProvider implements CommerceProvider {
  private sellables: SellableItem[];

  constructor() {
    this.sellables = [...products.map(productToSellable), discoverySetToSellable()];
  }

  getSellable(slug: string): SellableItem | undefined {
    return this.sellables.find((sellable) => sellable.slug === slug);
  }

  listSellables(): SellableItem[] {
    return this.sellables;
  }
}

export const commerceProvider: CommerceProvider = new DemoCommerceProvider();
