import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Términos",
  description: "Términos y condiciones de MALA PIEL.",
  robots: { index: false, follow: true },
};

export default function TerminosPage() {
  return (
    <LegalPage title="Términos" updated="13 de agosto de 2026">
      <p>
        Al usar este sitio aceptas que {siteConfig.name} es un{" "}
        <strong>proyecto conceptual de demostración</strong>, creado por Takumi Studio con fines
        de portafolio. No existe una empresa real detrás de la marca, ni relación comercial, ni
        obligación de venta.
      </p>

      <h2>Catálogo y precios</h2>
      <p>
        Los productos, fórmulas, precios y niveles de stock son ficticios y pueden cambiar sin
        aviso. Ningún pedido realizado en este sitio genera un cargo real ni un envío físico.
      </p>

      <h2>Asesor olfativo</h2>
      <p>
        LA HUELLA ofrece recomendaciones orientativas basadas en tus respuestas. No sustituye el
        consejo de un profesional y no garantiza que una fragancia te guste.
      </p>

      <h2>Propiedad</h2>
      <p>
        La dirección de arte, identidad visual y contenido de este proyecto pertenecen a Takumi
        Studio y se muestran con fines demostrativos.
      </p>

      <h2>Contacto</h2>
      <p>
        Para cualquier duda sobre este proyecto, visita la página de{" "}
        <a href="/contacto" className="underline underline-offset-4">
          contacto
        </a>
        .
      </p>
    </LegalPage>
  );
}
