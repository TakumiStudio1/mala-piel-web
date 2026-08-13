import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Política de cookies de MALA PIEL.",
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies" updated="13 de agosto de 2026">
      <p>Usamos dos tipos de almacenamiento local en este sitio:</p>

      <h2>Esenciales</h2>
      <ul>
        <li>Recordar el contenido de tu cesta entre visitas.</li>
        <li>Recordar tu elección de consentimiento de cookies.</li>
        <li>
          Mostrar la introducción animada de la home solo una vez por sesión de navegador.
        </li>
      </ul>
      <p>Estas no requieren consentimiento porque son necesarias para que el sitio funcione.</p>

      <h2>Analítica (opcional)</h2>
      <p>
        Si aceptas el aviso de cookies, registramos eventos como qué producto se ve, qué se añade
        al carrito o si se completa el asesor olfativo — sin datos personales identificables. Si
        rechazas, no se registra ningún evento de analítica.
      </p>

      <h2>Cambiar tu elección</h2>
      <p>
        Puedes borrar los datos de este sitio desde los ajustes de tu navegador para que el aviso
        de cookies vuelva a aparecer.
      </p>
    </LegalPage>
  );
}
