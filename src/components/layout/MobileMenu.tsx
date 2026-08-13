"use client";

import Link from "next/link";
import { useRef } from "react";
import { useFocusTrap } from "@/lib/a11y/useFocusTrap";
import { cn } from "@/lib/cn";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  onOpenAdvisor: () => void;
}

export function MobileMenu({ open, onClose, links, onOpenAdvisor }: MobileMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      tabIndex={-1}
      inert={!open}
      className={cn(
        "fixed inset-0 z-50 bg-[var(--color-carbon)] text-[var(--color-hueso)] flex flex-col transition-opacity duration-[var(--duration-component)] ease-[var(--ease-scar)] lg:hidden",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
    >
      <div className="container-editorial flex h-[var(--header-h)] items-center justify-end">
        <button
          type="button"
          onClick={onClose}
          className="p-2.5 rounded-[var(--radius-md)] hover:bg-white/10"
          aria-label="Cerrar menú"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <nav
        aria-label="Navegación móvil"
        className="container-editorial flex flex-1 flex-col justify-center gap-2"
      >
        {links.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="font-display text-4xl py-3 border-b border-[var(--color-carbon-line)] animate-fade-up"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="container-editorial pb-10 flex flex-col gap-4">
        <button
          type="button"
          onClick={onOpenAdvisor}
          className="font-label text-xs border border-[var(--color-hueso)]/40 rounded-[var(--radius-md)] py-4 text-center"
        >
          Abrir asesor olfativo · LA HUELLA
        </button>
        <div className="font-label text-xs text-[var(--color-plata)] flex justify-between">
          <Link href="/buscar" onClick={onClose}>
            Buscar
          </Link>
          <Link href="/cuenta" onClick={onClose}>
            Cuenta
          </Link>
        </div>
      </div>
    </div>
  );
}
