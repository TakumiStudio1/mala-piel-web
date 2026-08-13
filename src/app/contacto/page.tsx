import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escribe a MALA PIEL — proyecto conceptual de Takumi Studio.",
};

export default function ContactoPage() {
  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)] min-h-screen">
      <div className="container-editorial py-16 max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl mb-3">Contacto</h1>
        <p className="text-[var(--ink-muted)] mb-10">
          MALA PIEL es un proyecto conceptual — pero si quieres escribirnos sobre el diseño, la
          dirección de arte o cómo está construido este sitio, este formulario funciona de verdad
          (aunque no envía el mensaje a ningún buzón real todavía).
        </p>
        <ContactForm />
      </div>
    </div>
  );
}
