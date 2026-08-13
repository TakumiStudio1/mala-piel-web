import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/collection/CollectionBrowser";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Colección",
  description:
    "Las cinco fragancias de MALA PIEL: 02:17, PÓLVORA, ÚLTIMA COPA, PIEL MOJADA y NO ME OLVIDES. Perfumería nicho unisex, Extrait de Parfum de 50 ml.",
  alternates: { canonical: "/coleccion" },
};

export default function ColeccionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Colección", item: `${siteConfig.url}/coleccion` },
    ],
  };

  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-editorial py-16">
        <p className="font-label text-xs text-[var(--color-granate)] mb-4">La colección</p>
        <h1 className="font-display text-5xl sm:text-6xl mb-4">Cinco formas de quedarse.</h1>
        <p className="text-[var(--ink-muted)] max-w-xl mb-14">
          Cinco fragancias, cada una con su propia hora, su propia presencia y su propia forma de
          quedarse en la piel. Extrait de Parfum, 50&nbsp;ml.
        </p>
        <CollectionBrowser />
      </div>
    </div>
  );
}
