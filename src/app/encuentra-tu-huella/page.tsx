import type { Metadata } from "next";
import { AdvisorConversation } from "@/components/advisor/AdvisorConversation";

export const metadata: Metadata = {
  title: "Encuentra tu huella",
  description:
    "Habla con LA HUELLA, el asesor olfativo de MALA PIEL, y encuentra qué fragancia de la colección se queda en tu piel. No hace falta saber de perfumes.",
};

export default function EncuentraTuHuellaPage() {
  return (
    <div className="bg-[var(--color-carbon)] text-[var(--color-hueso)] min-h-[100svh] pt-[var(--header-h)]">
      <div className="container-editorial py-10 sm:py-16">
        <p className="font-label text-xs text-[var(--color-plata)] mb-4">Encuentra tu huella</p>
        <h1 className="font-display text-4xl sm:text-5xl max-w-2xl text-balance mb-2">
          No necesitas saber de notas.
        </h1>
        <p className="text-[var(--color-plata)] max-w-md mb-10">
          Solo cuéntame qué quieres dejar en la piel. LA HUELLA traduce recuerdos, momentos y
          personalidad en una fragancia real de la colección.
        </p>
      </div>
      <div className="border-t border-[var(--color-carbon-line)]">
        <div className="mx-auto max-w-2xl min-h-[70vh] flex flex-col">
          <AdvisorConversation variant="page" />
        </div>
      </div>
    </div>
  );
}
