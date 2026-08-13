import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/stores/cart-store";
import { products } from "@/data/products";

const IN_STOCK_SLUG = products.find((p) => p.stock > 0)!.slug;
const OUT_OF_STOCK_SLUG = products.find((p) => p.stock === 0)!.slug;

function resetStore() {
  useCartStore.setState({ lines: [], appliedCode: null, isOpen: false, lastError: null });
  window.localStorage.clear();
}

describe("cart store", () => {
  beforeEach(() => {
    resetStore();
  });

  it("adds a new item with quantity 1 by default", () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    const { lines } = useCartStore.getState();
    expect(lines).toHaveLength(1);
    expect(lines[0].item.slug).toBe(IN_STOCK_SLUG);
    expect(lines[0].quantity).toBe(1);
  });

  it("increments quantity when adding an already-present item", () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    useCartStore.getState().addItem(IN_STOCK_SLUG, 2);
    const { lines } = useCartStore.getState();
    expect(lines).toHaveLength(1);
    expect(lines[0].quantity).toBe(3);
  });

  it("refuses to add an out-of-stock item and records an error", () => {
    useCartStore.getState().addItem(OUT_OF_STOCK_SLUG);
    const { lines, lastError } = useCartStore.getState();
    expect(lines).toHaveLength(0);
    expect(lastError).toBeTruthy();
  });

  it("caps quantity at the item's stock", () => {
    const scarce = products.reduce((min, p) => (p.stock > 0 && p.stock < min.stock ? p : min));
    useCartStore.getState().addItem(scarce.slug, scarce.stock + 5);
    const line = useCartStore.getState().lines.find((l) => l.item.slug === scarce.slug);
    expect(line?.quantity).toBeLessThanOrEqual(scarce.stock);
  });

  it("removes an item", () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    useCartStore.getState().removeItem(IN_STOCK_SLUG);
    expect(useCartStore.getState().lines).toHaveLength(0);
  });

  it("setQuantity to 0 removes the line", () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    useCartStore.getState().setQuantity(IN_STOCK_SLUG, 0);
    expect(useCartStore.getState().lines).toHaveLength(0);
  });

  it("clearCart empties lines and the applied code", () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    useCartStore.setState({ appliedCode: "SOMECODE" });
    useCartStore.getState().clearCart();
    const state = useCartStore.getState();
    expect(state.lines).toHaveLength(0);
    expect(state.appliedCode).toBeNull();
  });

  it("persists cart lines to localStorage", async () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    await new Promise((resolve) => setTimeout(resolve, 0));
    const raw = window.localStorage.getItem("mala-piel-cart");
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(raw!);
    expect(parsed.state.lines).toHaveLength(1);
  });

  it("opens the drawer as a side effect of adding an item", () => {
    useCartStore.getState().addItem(IN_STOCK_SLUG);
    expect(useCartStore.getState().isOpen).toBe(true);
  });
});
