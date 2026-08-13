"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

export function StickyAddToCart({ product, watchId }: { product: Product; watchId: string }) {
  const [visible, setVisible] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setVisible(scrolledPast);
      },
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [watchId]);

  return (
    <div
      className={cn(
        "sm:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-carbon)]/12 bg-[var(--surface-raised)] px-5 py-3.5 flex items-center justify-between gap-3 transition-transform duration-[var(--duration-component)] ease-[var(--ease-scar)]",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!visible}
    >
      <div>
        <p className="font-display text-base leading-none">{product.name}</p>
        <p className="text-xs text-[var(--ink-muted)] mt-1">
          {product.stock === 0 ? "Agotado" : formatPrice(product.price)}
        </p>
      </div>
      <button
        type="button"
        disabled={product.stock === 0}
        onClick={() => addItem(product.slug)}
        tabIndex={visible ? 0 : -1}
        className="font-label text-xs rounded-[var(--radius-md)] bg-[var(--color-carbon)] text-[var(--color-hueso)] px-5 py-3 disabled:opacity-40"
      >
        {product.stock === 0 ? "Agotado" : "Añadir al carrito"}
      </button>
    </div>
  );
}
