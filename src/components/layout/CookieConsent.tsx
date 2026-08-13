"use client";

import { useConsentStore } from "@/stores/consent-store";
import Link from "next/link";

export function CookieConsent() {
  const analytics = useConsentStore((s) => s.analytics);
  const accept = useConsentStore((s) => s.accept);
  const decline = useConsentStore((s) => s.decline);

  if (analytics !== null) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-[var(--color-carbon-line)] bg-[var(--color-carbon)] text-[var(--color-hueso)]"
    >
      <div className="container-editorial py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm max-w-xl text-[var(--color-plata)]">
          Usamos cookies esenciales para que la web funcione y, si lo aceptas,
          analítica para entender qué encuentras. Puedes leer más en nuestra{" "}
          <Link href="/cookies" className="underline underline-offset-4 text-[var(--color-hueso)]">
            política de cookies
          </Link>
          .
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={decline}
            className="font-label text-xs border border-[var(--color-hueso)]/30 rounded-[var(--radius-md)] px-5 py-3"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={accept}
            className="font-label text-xs bg-[var(--color-hueso)] text-[var(--color-carbon)] rounded-[var(--radius-md)] px-5 py-3"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
