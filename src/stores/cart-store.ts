"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { commerceProvider } from "@/lib/commerce/provider";
import { calculateTotals, validateRedemptionCode } from "@/lib/commerce/totals";
import type { CartLine, CartTotals } from "@/types/commerce";
import { trackEvent } from "@/lib/analytics/events";

interface CartState {
  lines: CartLine[];
  appliedCode: string | null;
  isOpen: boolean;
  lastError: string | null;
  addItem: (slug: string, quantity?: number) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  applyCode: (code: string) => boolean;
  clearCode: () => void;
  clearCart: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  totals: () => CartTotals;
}

const MAX_QUANTITY_PER_LINE = 9;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      appliedCode: null,
      isOpen: false,
      lastError: null,

      addItem: (slug, quantity = 1) => {
        const sellable = commerceProvider.getSellable(slug);
        if (!sellable) return;
        if (sellable.stock <= 0) {
          set({ lastError: `${sellable.name} está agotado ahora mismo.` });
          return;
        }

        set((state) => {
          const existing = state.lines.find((line) => line.item.slug === slug);
          const nextLines = existing
            ? state.lines.map((line) =>
                line.item.slug === slug
                  ? {
                      ...line,
                      quantity: Math.min(
                        MAX_QUANTITY_PER_LINE,
                        Math.min(sellable.stock, line.quantity + quantity),
                      ),
                    }
                  : line,
              )
            : [
                ...state.lines,
                {
                  item: sellable,
                  quantity: Math.min(
                    MAX_QUANTITY_PER_LINE,
                    Math.min(sellable.stock, quantity),
                  ),
                },
              ];
          return { lines: nextLines, lastError: null, isOpen: true };
        });

        trackEvent("add_to_cart", { slug, quantity });
      },

      removeItem: (slug) => {
        set((state) => ({
          lines: state.lines.filter((line) => line.item.slug !== slug),
        }));
      },

      setQuantity: (slug, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return { lines: state.lines.filter((line) => line.item.slug !== slug) };
          }
          return {
            lines: state.lines.map((line) =>
              line.item.slug === slug
                ? {
                    ...line,
                    quantity: Math.min(
                      MAX_QUANTITY_PER_LINE,
                      Math.min(line.item.stock, quantity),
                    ),
                  }
                : line,
            ),
          };
        });
      },

      applyCode: (code) => {
        const { lines } = get();
        const result = validateRedemptionCode(code, lines);
        if (result.ok) {
          set({ appliedCode: code.trim().toUpperCase(), lastError: null });
        } else {
          set({ lastError: result.message });
        }
        return result.ok;
      },

      clearCode: () => set({ appliedCode: null }),

      clearCart: () => set({ lines: [], appliedCode: null }),

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),

      // Non-reactive read only (e.g. useCartStore.getState().totals()).
      // Never use as a hook selector — a new object every call breaks
      // Zustand's reference-equality check and causes a render loop.
      // Components should select `lines`/`appliedCode` and call
      // calculateTotals() directly instead.
      totals: () => calculateTotals(get().lines, get().appliedCode),
    }),
    {
      name: "mala-piel-cart",
      partialize: (state) => ({ lines: state.lines, appliedCode: state.appliedCode }),
    },
  ),
);
