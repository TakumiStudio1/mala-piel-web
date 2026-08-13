import type { Metadata } from "next";
import { CheckoutForm } from "@/components/commerce/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Checkout de demostración de MALA PIEL — sin pago real.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)] min-h-screen">
      <div className="container-editorial py-14 max-w-4xl">
        <h1 className="font-display text-4xl sm:text-5xl mb-3">Checkout</h1>
        <p className="text-[var(--ink-muted)] mb-10">
          Demostración funcional — no se procesan pagos reales en este proyecto conceptual.
        </p>
        <CheckoutForm />
      </div>
    </div>
  );
}
