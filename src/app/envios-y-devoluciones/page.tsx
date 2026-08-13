import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/data/site-config";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Envíos y devoluciones",
  description: "Política de envíos y devoluciones de MALA PIEL.",
  robots: { index: false, follow: true },
};

export default function EnviosPage() {
  return (
    <LegalPage title="Envíos y devoluciones" updated="13 de agosto de 2026">
      <p>
        Esta página describe cómo funcionarían los envíos y devoluciones de {siteConfig.name} en
        una tienda real. En esta demostración no se procesan pedidos físicos: el checkout es
        conceptual y ningún producto se envía.
      </p>

      <h2>Envíos</h2>
      <ul>
        <li>Envío estándar gratuito a partir de {formatPrice(120)} en pedidos a España peninsular.</li>
        <li>
          Por debajo de ese importe, el envío estándar tiene un coste de {formatPrice(6.9)},
          calculado en el checkout.
        </li>
        <li>Plazo estimado de entrega: 2–4 días laborables desde la confirmación del pedido.</li>
        <li>
          Los frascos se envían en el estuche de MALA PIEL, protegidos con el mismo cuidado que el
          ritual de apertura en tienda.
        </li>
      </ul>

      <h2>Devoluciones</h2>
      <ul>
        <li>Aceptamos devoluciones hasta 30 días después de la entrega.</li>
        <li>El frasco debe conservarse precintado y sin usar, en su embalaje original.</li>
        <li>El Discovery Set no admite devolución una vez abierto, por tratarse de muestras.</li>
        <li>El reembolso se procesa sobre el mismo método de pago original, en un plazo de 5–10 días laborables tras recibir la devolución.</li>
      </ul>

      <h2>Discovery Set y código de descuento</h2>
      <p>
        Si compraste el Discovery Set y decides después un frasco de 50&nbsp;ml, puedes aplicar el
        código de tu set en el carrito para descontar su precio del importe final.
      </p>
    </LegalPage>
  );
}
