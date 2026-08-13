"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { AdvisorPanel } from "@/components/advisor/AdvisorPanel";
import { CookieConsent } from "@/components/layout/CookieConsent";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Saltar al contenido principal
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer />
      <AdvisorPanel />
      <CookieConsent />
    </>
  );
}
