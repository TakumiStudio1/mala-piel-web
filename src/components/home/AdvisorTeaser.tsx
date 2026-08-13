"use client";

import { Monogram } from "@/components/brand/Monogram";
import { Button } from "@/components/ui/Button";
import { useAdvisorStore } from "@/stores/advisor-store";

export function AdvisorTeaser() {
  const openAdvisor = useAdvisorStore((s) => s.open);

  return (
    <section className="bg-[var(--color-hueso)] py-24 sm:py-32">
      <div className="container-editorial flex flex-col items-center text-center gap-8 max-w-2xl mx-auto">
        <Monogram className="text-4xl" />
        <p className="font-display text-[clamp(1.75rem,4.5vw,3rem)] leading-tight text-balance">
          No necesitas saber de notas. Solo cuéntame qué quieres dejar en la piel.
        </p>
        <p className="text-[var(--ink-muted)] max-w-md">
          LA HUELLA es el asesor olfativo de MALA PIEL: cinco preguntas, cero tecnicismos, una
          fragancia real de la colección.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/encuentra-tu-huella" variant="primary">
            Encuentra tu huella
          </Button>
          <Button variant="outline" onClick={openAdvisor}>
            Abrir aquí mismo
          </Button>
        </div>
      </div>
    </section>
  );
}
