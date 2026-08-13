"use client";

import { useState } from "react";
import Image from "next/image";
import { useCartStore } from "@/stores/cart-store";
import { calculateTotals } from "@/lib/commerce/totals";
import { checkoutSchema, type CheckoutFormErrors, type CheckoutFormValues } from "@/lib/commerce/checkout-schema";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics/events";
import type { CartLine } from "@/types/commerce";

const EMPTY_FORM: CheckoutFormValues = {
  email: "",
  fullName: "",
  address: "",
  city: "",
  postalCode: "",
  country: "España",
  phone: "",
};

interface ConfirmedOrder {
  orderNumber: string;
  lines: CartLine[];
  total: number;
  email: string;
}

export function CheckoutForm() {
  const lines = useCartStore((s) => s.lines);
  const appliedCode = useCartStore((s) => s.appliedCode);
  const clearCart = useCartStore((s) => s.clearCart);
  const totals = calculateTotals(lines, appliedCode);

  const [form, setForm] = useState<CheckoutFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  function updateField<K extends keyof CheckoutFormValues>(field: K, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: CheckoutFormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof CheckoutFormValues;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    trackEvent("begin_checkout", { itemCount: totals.itemCount, total: totals.total });

    // Demo confirmation — no real payment gateway is called. See README for
    // how to swap this for Stripe Checkout or Shopify Checkout.
    setTimeout(() => {
      const orderNumber = `MP-${Date.now().toString(36).toUpperCase()}`;
      setConfirmed({ orderNumber, lines, total: totals.total, email: result.data.email });
      trackEvent("purchase_demo", { itemCount: totals.itemCount, total: totals.total });
      clearCart();
      setSubmitting(false);
    }, 700);
  }

  if (confirmed) {
    return (
      <div className="max-w-lg mx-auto flex flex-col items-center text-center gap-5 py-10">
        <span className="font-label text-[0.65rem] text-[var(--color-granate)] border border-[var(--color-granate)]/40 rounded-full px-3 py-1">
          Pedido de demostración
        </span>
        <p className="font-display text-3xl">Gracias por dejarte quedar en la piel.</p>
        <p className="text-[var(--ink-muted)]">
          Pedido <span className="text-[var(--ink)]">{confirmed.orderNumber}</span> confirmado.
          Te hemos enviado (de forma simulada) la confirmación a{" "}
          <span className="text-[var(--ink)]">{confirmed.email}</span>.
        </p>
        <div className="w-full rounded-[var(--radius-lg)] border border-[var(--color-carbon)]/10 p-5 text-left flex flex-col gap-3">
          {confirmed.lines.map((line) => (
            <div key={line.item.slug} className="flex items-center gap-3">
              <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-carbon)]">
                <Image src={line.item.image} alt="" fill sizes="48px" className="object-cover" />
              </div>
              <p className="text-sm flex-1">
                {line.item.name} × {line.quantity}
              </p>
              <p className="text-sm">{formatPrice(line.item.price * line.quantity)}</p>
            </div>
          ))}
          <div className="flex justify-between font-display text-lg pt-3 border-t border-[var(--color-carbon)]/10">
            <span>Total</span>
            <span>{formatPrice(confirmed.total)}</span>
          </div>
        </div>
        <p className="text-xs text-[var(--ink-muted)] max-w-sm">
          Esto es un proyecto conceptual: no se ha realizado ningún cargo real ni se ha enviado
          ningún producto físico.
        </p>
        <Button href="/coleccion" variant="primary">
          Seguir explorando
        </Button>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-24 text-center">
        <p className="font-display text-2xl">Tu cesta está vacía.</p>
        <Button href="/coleccion" variant="primary">
          Ver colección
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[1fr_20rem] gap-12 items-start">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div>
          <p className="font-label text-xs text-[var(--ink-muted)] mb-4">Contacto</p>
          <Field
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={(v) => updateField("email", v)}
            error={errors.email}
          />
        </div>

        <div>
          <p className="font-label text-xs text-[var(--ink-muted)] mb-4">Dirección de envío</p>
          <div className="flex flex-col gap-4">
            <Field
              label="Nombre completo"
              name="fullName"
              value={form.fullName}
              onChange={(v) => updateField("fullName", v)}
              error={errors.fullName}
            />
            <Field
              label="Dirección"
              name="address"
              value={form.address}
              onChange={(v) => updateField("address", v)}
              error={errors.address}
            />
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Ciudad"
                name="city"
                value={form.city}
                onChange={(v) => updateField("city", v)}
                error={errors.city}
              />
              <Field
                label="Código postal"
                name="postalCode"
                value={form.postalCode}
                onChange={(v) => updateField("postalCode", v)}
                error={errors.postalCode}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="País"
                name="country"
                value={form.country}
                onChange={(v) => updateField("country", v)}
                error={errors.country}
              />
              <Field
                label="Teléfono (opcional)"
                name="phone"
                type="tel"
                value={form.phone ?? ""}
                onChange={(v) => updateField("phone", v)}
              />
            </div>
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--color-carbon)]/12 p-4">
          <p className="font-label text-xs text-[var(--ink-muted)] mb-2">Pago</p>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            Esta es una demostración: no se solicitan ni procesan datos de tarjeta. Al confirmar,
            simulamos el pedido sin ningún cargo real.
          </p>
        </div>

        <Button type="submit" variant="primary" fullWidth disabled={submitting}>
          {submitting ? "Confirmando…" : "Confirmar pedido de demostración"}
        </Button>
      </form>

      <aside className="rounded-[var(--radius-lg)] border border-[var(--color-carbon)]/10 p-6 flex flex-col gap-3 lg:sticky lg:top-28">
        <h2 className="font-display text-xl mb-1">Tu pedido</h2>
        {lines.map((line) => (
          <div key={line.item.slug} className="flex justify-between text-sm">
            <span className="text-[var(--ink-muted)]">
              {line.item.name} × {line.quantity}
            </span>
            <span>{formatPrice(line.item.price * line.quantity)}</span>
          </div>
        ))}
        <div className="border-t border-[var(--color-carbon)]/10 pt-3 flex flex-col gap-1.5">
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
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-label text-[0.65rem] block mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="w-full rounded-[var(--radius-md)] border border-[var(--color-carbon)]/20 bg-transparent px-3.5 py-2.5 text-sm"
      />
      {error && (
        <p id={`${name}-error`} role="alert" className="text-xs text-[var(--color-granate)] mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}
