"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useFocusTrap } from "@/lib/a11y/useFocusTrap";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

export function CompareModal({
  products,
  onClose,
  onRemove,
}: {
  products: Product[];
  onClose: () => void;
  onRemove: (slug: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);

  return (
    <div className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-[var(--color-carbon)]/70" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Comparador de fragancias"
        tabIndex={-1}
        className="relative z-10 w-full sm:max-w-4xl max-h-[85vh] overflow-y-auto rounded-t-[var(--radius-lg)] sm:rounded-[var(--radius-lg)] bg-[var(--color-hueso)] p-6 sm:p-10"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl sm:text-3xl">Comparar fragancias</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar comparador"
            className="p-2 rounded-[var(--radius-md)] hover:bg-black/5"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div
          className={cn(
            "grid gap-6",
            products.length === 1 && "grid-cols-1 max-w-xs",
            products.length === 2 && "grid-cols-2",
            products.length >= 3 && "grid-cols-3",
          )}
        >
          {products.map((product) => (
            <div key={product.slug} className="flex flex-col gap-4">
              <div className="relative aspect-[3/5] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-carbon)]">
                <Image
                  src={product.images.hero}
                  alt={product.images.heroAlt}
                  fill
                  sizes="(min-width: 640px) 20rem, 90vw"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-xl">{product.name}</h3>
                <p className="text-xs text-[var(--ink-muted)]">{product.claim}</p>
              </div>
              <dl className="text-xs flex flex-col gap-2">
                <Row label="Familia" value={product.familyLabel} />
                <Row label="Intensidad" value={`${product.intensity}/5`} />
                <Row label="Duración" value={product.longevity} />
                <Row
                  label="Presencia"
                  value={
                    product.presence === "cerca"
                      ? "Cercana"
                      : product.presence === "expansiva"
                        ? "Expansiva"
                        : "Equilibrada"
                  }
                />
                <Row label="Salida" value={product.notes.salida.join(", ")} />
                <Row label="Corazón" value={product.notes.corazon.join(", ")} />
                <Row label="Fondo" value={product.notes.fondo.join(", ")} />
                <Row label="Precio" value={formatPrice(product.price)} />
              </dl>
              <div className="flex gap-2 mt-auto">
                <Link
                  href={`/perfume/${product.slug}`}
                  className="font-label text-[0.65rem] underline underline-offset-4"
                >
                  Ver ficha
                </Link>
                <button
                  type="button"
                  onClick={() => onRemove(product.slug)}
                  className="font-label text-[0.65rem] text-[var(--ink-muted)] underline underline-offset-4 ml-auto"
                >
                  Quitar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-[var(--color-carbon)]/10 pt-2">
      <dt className="font-label text-[0.6rem] text-[var(--ink-muted)]">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
