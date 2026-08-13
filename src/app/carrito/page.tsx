import type { Metadata } from "next";
import { CartPageContent } from "@/components/commerce/CartPageContent";

export const metadata: Metadata = {
  title: "Tu cesta",
  description: "Revisa tu cesta de MALA PIEL antes de pasar al checkout.",
  robots: { index: false, follow: true },
};

export default function CarritoPage() {
  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)] min-h-screen">
      <div className="container-editorial py-14 max-w-5xl">
        <h1 className="font-display text-4xl sm:text-5xl mb-10">Tu cesta</h1>
        <CartPageContent />
      </div>
    </div>
  );
}
