"use client";

import Image from "next/image";
import { useState } from "react";
import { useCartStore } from "@/stores/cart-store";
import { calculateTotals } from "@/lib/commerce/totals";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";
import { discoverySet } from "@/data/discovery-set";

export function CartPageContent() {
  const lines = useCartStore((s) => s.lines);
  const appliedCode = useCartStore((s) => s.appliedCode);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCode = useCartStore((s) => s.applyCode);
  const clearCode = useCartStore((s) => s.clearCode);
  const lastError = useCartStore((s) => s.lastError);
  const totals = calculateTotals(lines, appliedCode);
  const [codeInput, setCodeInput] = useState("");

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-24 text-center">
        <p className="font-display text-3xl">Tu cesta está vacía.</p>
        <p className="text-[var(--ink-muted)] max-w-sm">
          Todavía no has elegido cómo quedarte en la piel de nadie. Empieza por la colección o
          deja que LA HUELLA te oriente.
        </p>
        <div className="flex gap-3">
          <Button href="/coleccion" variant="primary">
            Ver colección
          </Button>
          <Button href="/encuentra-tu-huella" variant="outline">
            Encuentra tu huella
          </Button>
        </div>
      </div>
    );
  }

  function handleApplyCode(e: React.FormEvent) {
    e.preventDefault();
    if (!codeInput.trim()) return;
    applyCode(codeInput);
  }

  return (
    <div className="grid lg:grid-cols-[1fr_22rem] gap-12 items-start">
      <ul className="flex flex-col gap-6">
        {lines.map((line) => (
          <li
            key={line.item.slug}
            className="flex gap-5 border-b border-[var(--color-carbon)]/10 pb-6"
          >
            <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-carbon)]">
              <Image
                src={line.item.image}
                alt={line.item.imageAlt}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-xl leading-tight">{line.item.name}</p>
                  <p className="text-sm text-[var(--ink-muted)]">{line.item.size}</p>
                </div>
                <p className="font-label text-sm shrink-0">
                  {formatPrice(line.item.price * line.quantity)}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center border border-[var(--color-carbon)]/15 rounded-[var(--radius-md)]">
                  <button
                    type="button"
                    className="h-9 w-9"
                    aria-label={`Reducir cantidad de ${line.item.name}`}
                    onClick={() => setQuantity(line.item.slug, line.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm" aria-label={`Cantidad: ${line.quantity}`}>
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    className="h-9 w-9"
                    aria-label={`Aumentar cantidad de ${line.item.name}`}
                    disabled={line.quantity >= line.item.stock}
                    onClick={() => setQuantity(line.item.slug, line.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(line.item.slug)}
                  className="text-xs underline underline-offset-4 text-[var(--ink-muted)]"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="rounded-[var(--radius-lg)] border border-[var(--color-carbon)]/10 p-6 flex flex-col gap-4 lg:sticky lg:top-28">
        <h2 className="font-display text-2xl mb-1">Resumen</h2>
        {totals.freeShippingRemaining > 0 ? (
          <p className="text-xs text-[var(--ink-muted)]">
            Te faltan {formatPrice(totals.freeShippingRemaining)} para envío gratis.
          </p>
        ) : (
          <p className="text-xs text-[var(--color-granate)]">Envío gratis aplicado.</p>
        )}

        <form onSubmit={handleApplyCode} className="flex flex-col gap-2">
          <label htmlFor="cart-page-code" className="font-label text-[0.65rem]">
            Código de descuento
          </label>
          <div className="flex gap-2">
            <input
              id="cart-page-code"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder={discoverySet.redemptionCode}
              className="flex-1 min-w-0 rounded-[var(--radius-md)] border border-[var(--color-carbon)]/20 bg-transparent px-3 py-2 text-sm"
            />
            <Button type="submit" variant="outline">
              Aplicar
            </Button>
          </div>
          {appliedCode && (
            <p className="text-xs flex items-center justify-between text-[var(--color-granate)]">
              <span>Código {appliedCode} aplicado.</span>
              <button type="button" onClick={clearCode} className="underline">
                Quitar
              </button>
            </p>
          )}
          {lastError && !appliedCode && (
            <p role="alert" className="text-xs text-[var(--color-granate)]">
              {lastError}
            </p>
          )}
        </form>

        <div className="flex flex-col gap-2 border-t border-[var(--color-carbon)]/10 pt-4">
          <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
          {totals.discount > 0 && (
            <Row label="Descuento" value={`−${formatPrice(totals.discount)}`} accent />
          )}
          <Row label="Envío" value={totals.shipping === 0 ? "Gratis" : formatPrice(totals.shipping)} />
          <div className="flex justify-between font-display text-xl pt-2 border-t border-[var(--color-carbon)]/10">
            <span>Total</span>
            <span>{formatPrice(totals.total)}</span>
          </div>
        </div>

        <Button href="/checkout" variant="primary" fullWidth>
          Ir al checkout
        </Button>
        <p className="text-center text-[0.65rem] text-[var(--ink-muted)]">
          Impuestos incluidos. {siteConfig.legalName} — demo conceptual, sin pago real.
        </p>
      </aside>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`flex justify-between text-sm ${accent ? "text-[var(--color-granate)]" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
