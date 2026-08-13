import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/brand/Wordmark";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-svh flex flex-col items-center justify-center gap-8 bg-[var(--color-carbon)] text-[var(--color-hueso)] px-6 text-center">
      <Wordmark subtitle className="text-2xl" />
      <div>
        <p className="font-display text-[clamp(4rem,14vw,8rem)] leading-none" aria-hidden="true">
          404
        </p>
        <h1 className="font-display text-2xl sm:text-3xl mt-4 max-w-md text-balance mx-auto">
          Esta huella no lleva a ningún sitio.
        </h1>
        <p className="text-[var(--color-plata)] mt-3 max-w-sm mx-auto">
          La página que buscas no existe o se ha movido. Vuelve a un sitio que sí se queda.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/" variant="inverse">
          Volver al inicio
        </Button>
        <Button href="/coleccion" variant="outline-inverse">
          Ver la colección
        </Button>
      </div>
    </div>
  );
}
