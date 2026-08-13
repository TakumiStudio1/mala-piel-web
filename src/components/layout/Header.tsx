"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { useCartStore } from "@/stores/cart-store";
import { useAdvisorStore } from "@/stores/advisor-store";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { href: "/coleccion", label: "Colección" },
  { href: "/discovery-set", label: "Discovery Set" },
  { href: "/encuentra-tu-huella", label: "Encuentra tu huella" },
  { href: "/manifiesto", label: "Manifiesto" },
];

// Only the home page has a full-bleed dark hero directly under the header —
// PDPs use a padded light (hueso) layout, so a transparent hueso-on-hueso
// header there would be unreadable.
const TRANSPARENT_CAPABLE = (pathname: string) => pathname === "/";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Close the mobile menu on navigation. Adjusted during render (React's
  // recommended pattern for "reset state when a prop changes") rather than
  // in an effect, so it takes effect in the same commit as the route change.
  const [menuClosedForPathname, setMenuClosedForPathname] = useState(pathname);
  if (pathname !== menuClosedForPathname) {
    setMenuClosedForPathname(pathname);
    setMobileOpen(false);
  }
  const itemCount = useCartStore((state) =>
    state.lines.reduce((sum, line) => sum + line.quantity, 0),
  );
  const openCart = useCartStore((state) => state.open);
  const openAdvisor = useAdvisorStore((state) => state.open);

  const transparentCapable = TRANSPARENT_CAPABLE(pathname);
  const isTransparent = transparentCapable && !scrolled;

  useEffect(() => {
    if (!transparentCapable) return;
    function onScroll() {
      setScrolled(window.scrollY > 64);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentCapable]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-[var(--duration-component)] ease-[var(--ease-scar)]",
          isTransparent
            ? "bg-transparent"
            : "bg-[var(--color-carbon)]/95 backdrop-blur-md border-b border-[var(--color-carbon-line)]",
        )}
      >
        <div className="container-editorial flex h-[var(--header-h)] items-center justify-between text-[var(--color-hueso)]">
          <Link
            href="/"
            className="shrink-0"
            aria-label="MALA PIEL — inicio"
          >
            <Wordmark className="text-base sm:text-lg" />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-8 font-label text-xs"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[var(--color-plata)] transition-colors duration-[var(--duration-micro)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={openAdvisor}
              className="hidden sm:inline-flex font-label text-xs items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-hueso)]/30 px-4 py-2.5 hover:border-[var(--color-hueso)] transition-colors duration-[var(--duration-micro)]"
            >
              LA HUELLA
            </button>
            <Link
              href="/buscar"
              className="p-2.5 rounded-[var(--radius-md)] hover:bg-white/10 transition-colors"
              aria-label="Buscar"
            >
              <SearchIcon />
            </Link>
            <Link
              href="/cuenta"
              className="hidden sm:inline-flex p-2.5 rounded-[var(--radius-md)] hover:bg-white/10 transition-colors"
              aria-label="Cuenta"
            >
              <AccountIcon />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative p-2.5 rounded-[var(--radius-md)] hover:bg-white/10 transition-colors"
              aria-label={`Abrir cesta${itemCount > 0 ? `, ${itemCount} artículos` : ""}`}
            >
              <CartIcon />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-granate)] px-1 text-[0.6rem] font-medium leading-none text-[var(--color-hueso)]">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2.5 rounded-[var(--radius-md)] hover:bg-white/10 transition-colors"
              aria-label="Abrir menú"
              aria-haspopup="dialog"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        onOpenAdvisor={() => {
          setMobileOpen(false);
          openAdvisor();
        }}
      />
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function AccountIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M4.5 20c1.5-4 4.2-6 7.5-6s6 2 7.5 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
