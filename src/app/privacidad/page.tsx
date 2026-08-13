import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Política de privacidad de MALA PIEL.",
  robots: { index: false, follow: true },
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Privacidad" updated="13 de agosto de 2026">
      <p>
        {siteConfig.name} es un proyecto conceptual de Takumi Studio. Esta política describe, de
        forma orientativa, qué datos trata esta demostración y cómo.
      </p>

      <h2>Qué guardamos y dónde</h2>
      <ul>
        <li>
          <strong>Cesta y preferencias:</strong> se guardan en tu propio navegador
          (localStorage), no en un servidor. Si borras los datos del sitio, se pierden.
        </li>
        <li>
          <strong>Consentimiento de cookies:</strong> tu elección (aceptar/rechazar analítica) se
          guarda igualmente en tu navegador.
        </li>
        <li>
          <strong>Checkout de demostración:</strong> los datos que introduces (nombre, dirección,
          email) se usan solo para mostrarte una confirmación en pantalla. No se envían a ningún
          servidor ni se almacenan.
        </li>
        <li>
          <strong>Newsletter:</strong> el email que introduces se envía a un endpoint de
          demostración que lo valida pero no lo persiste ni lo comparte con terceros.
        </li>
        <li>
          <strong>Asesor olfativo (LA HUELLA):</strong> tus respuestas se procesan para calcular
          una recomendación y no se guardan más allá de tu sesión en el navegador. Puedes borrar la
          conversación en cualquier momento con &quot;Reiniciar&quot;.
        </li>
      </ul>

      <h2>Analítica</h2>
      <p>
        Solo activamos eventos de analítica si aceptas el aviso de cookies. No enviamos el texto
        libre que escribes al asesor olfativo a ninguna herramienta de analítica — solo eventos
        agregados (por ejemplo, qué fragancia se recomendó).
      </p>

      <h2>Modo IA del asesor olfativo</h2>
      <p>
        Si el modo IA está activado mediante variables de entorno, tus respuestas estructuradas se
        envían a un proveedor externo (por ejemplo, OpenAI) para generar la explicación. La clave
        de API vive solo en el servidor y nunca se expone al navegador.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Como este proyecto no mantiene una base de datos de usuarios, no hay un perfil que
        exportar o eliminar más allá de lo que guarda tu propio navegador. Para cualquier consulta,
        visita la página de{" "}
        <a href="/contacto" className="underline underline-offset-4">
          contacto
        </a>
        .
      </p>
    </LegalPage>
  );
}
