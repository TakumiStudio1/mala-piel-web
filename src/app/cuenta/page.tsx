import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Cuenta",
  description: "Cuenta MALA PIEL — proyecto conceptual, sin registro real en esta demo.",
};

export default function CuentaPage() {
  return (
    <div className="container-editorial py-32 min-h-[60vh] flex flex-col items-start gap-6 max-w-lg">
      <p className="font-label text-xs text-[var(--color-granate)]">Cuenta · demo</p>
      <h1 className="font-display text-4xl">Todavía no hay cuentas reales aquí.</h1>
      <p className="text-[var(--ink-muted)]">
        MALA PIEL es un proyecto conceptual: esta demo no incluye registro, contraseñas ni
        historial de pedidos reales. El carrito y tus preferencias se guardan localmente en tu
        navegador, sin necesidad de iniciar sesión.
      </p>
      <p className="text-[var(--ink-muted)] text-sm">
        En una versión de producción, esta pantalla conectaría con un proveedor de autenticación
        (por ejemplo, Shopify Customer Accounts o Clerk/Auth.js) — ver README para la integración.
      </p>
      <Button href="/coleccion" variant="primary">
        Ver la colección
      </Button>
    </div>
  );
}
