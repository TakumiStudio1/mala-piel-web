"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useCartStore } from "@/stores/cart-store";
import { useFocusTrap } from "@/lib/a11y/useFocusTrap";
import { calculateTotals } from "@/lib/commerce/totals";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { discoverySet } from "@/data/discovery-set";
import { siteConfig } from "@/data/site-config";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCode = useCartStore((s) => s.applyCode);
  const clearCode = useCartStore((s) => s.clearCode);
  const appliedCode = useCartStore((s) => s.appliedCode);
  const lastError = useCartStore((s) => s.lastError);
  const totals = calculateTotals(lines, appliedCode);

  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, isOpen, close);
  const [codeInput, setCodeInput] = useState("");

  const hasDiscoverySet = lines.some((line) => line.item.slug === discoverySet.slug);
  const suggestDiscoverySet = !hasDiscoverySet && lines.length > 0 && lines.length < 2;

  function handleApplyCode(e: React.FormEvent) {
    e.preventDefault();
    if (!codeInput.trim()) return;
    applyCode(codeInput);
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "fixed inset-0 z-[60] bg-[var(--color-carbon)]/60 transition-opacity duration-[var(--duration-component)]",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Cesta de compra"
        tabIndex={-1}
        inert={!isOpen}
        className={cn(
          "fixed right-0 top-0 z-[61] h-full w-full sm:w-[26rem] bg-[var(--color-hueso)] text-[var(--color-carbon)] flex flex-col transition-transform duration-[var(--duration-component)] ease-[var(--ease-scar)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-6 h-[var(--header-h)] border-b border-[var(--color-carbon)]/10">
          <h2 className="font-display text-xl">Tu cesta</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar cesta"
            className="p-2 rounded-[var(--radius-md)] hover:bg-black/5"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {lastError ?? `${totals.itemCount} artículos en la cesta`}
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="font-display text-2xl">Tu cesta está vacía.</p>
            <p className="text-sm text-[var(--ink-muted)]">
              Todavía no has elegido cómo quedarte en la piel de nadie.
            </p>
            <Button href="/coleccion" variant="primary" onClick={close}>
              Ver la colección
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
              {totals.freeShippingRemaining > 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">
                  Te faltan {formatPrice(totals.freeShippingRemaining)} para envío gratis.
                </p>
              ) : (
                <p className="text-xs text-[var(--color-granate)]">Envío gratis aplicado.</p>
              )}
              <div className="h-px w-full bg-[var(--color-carbon)]/10">
                <div
                  className="h-px bg-[var(--color-granate)] transition-all duration-500"
                  style={{
                    width: `${Math.min(100, (1 - totals.freeShippingRemaining / siteConfig.freeShippingThreshold) * 100)}%`,
                  }}
                />
              </div>

              <ul className="flex flex-col gap-5">
                {lines.map((line) => (
                  <li key={line.item.slug} className="flex gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-carbon)]">
                      <Image
                        src={line.item.image}
                        alt={line.item.imageAlt}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base leading-tight">{line.item.name}</p>
                          <p className="text-xs text-[var(--ink-muted)]">{line.item.size}</p>
                        </div>
                        <p className="font-label text-xs shrink-0">
                          {formatPrice(line.item.price * line.quantity)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-[var(--color-carbon)]/15 rounded-[var(--radius-md)]">
                          <button
                            type="button"
                            className="h-8 w-8 min-h-0"
                            aria-label={`Reducir cantidad de ${line.item.name}`}
                            onClick={() => setQuantity(line.item.slug, line.quantity - 1)}
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm" aria-label={`Cantidad: ${line.quantity}`}>
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            className="h-8 w-8 min-h-0"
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

              {suggestDiscoverySet && (
                <Link
                  href="/discovery-set"
                  onClick={close}
                  className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-carbon)]/12 p-3 hover:border-[var(--color-carbon)]/30 transition-colors"
                >
                  <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-carbon)]">
                    <Image
                      src={discoverySet.images.hero}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xs">
                    ¿Aún no decides? Prueba las cinco con el{" "}
                    <span className="underline underline-offset-2">Discovery Set</span> por{" "}
                    {formatPrice(discoverySet.price)}.
                  </span>
                </Link>
              )}

              <form onSubmit={handleApplyCode} className="flex flex-col gap-2">
                <label htmlFor="cart-code" className="font-label text-[0.65rem]">
                  Código de descuento
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-code"
                    name="code"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="CINCOFORMAS"
                    className="flex-1 min-w-0 rounded-[var(--radius-md)] border border-[var(--color-carbon)]/20 bg-transparent px-3 py-2 text-sm"
                  />
                  <Button type="submit" variant="outline" className="text-[var(--color-carbon)] shrink-0">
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
            </div>

            <div className="border-t border-[var(--color-carbon)]/10 px-6 py-5 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-sm text-[var(--color-granate)]">
                  <span>Descuento</span>
                  <span>−{formatPrice(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span>Envío</span>
                <span>{totals.shipping === 0 ? "Gratis" : formatPrice(totals.shipping)}</span>
              </div>
              <div className="flex justify-between font-display text-lg pt-1">
                <span>Total</span>
                <span>{formatPrice(totals.total)}</span>
              </div>
              <Button href="/checkout" onClick={close} variant="primary" fullWidth>
                Ir al checkout
              </Button>
              <p className="text-center text-[0.65rem] text-[var(--ink-muted)]">
                Impuestos incluidos. Envío calculado en el checkout.
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}
