"use client";

import { useRef } from "react";
import { useAdvisorStore } from "@/stores/advisor-store";
import { useFocusTrap } from "@/lib/a11y/useFocusTrap";
import { cn } from "@/lib/cn";
import { AdvisorConversation } from "@/components/advisor/AdvisorConversation";

export function AdvisorPanel() {
  const isOpen = useAdvisorStore((s) => s.isOpen);
  const close = useAdvisorStore((s) => s.close);
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, isOpen, close);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "fixed inset-0 z-[80] bg-[var(--color-carbon)]/70 transition-opacity duration-[var(--duration-component)]",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Asesor olfativo LA HUELLA"
        tabIndex={-1}
        inert={!isOpen}
        className={cn(
          "fixed right-0 top-0 z-[81] h-full w-full sm:w-[27rem] bg-[var(--color-carbon)] text-[var(--color-hueso)] flex flex-col transition-transform duration-[var(--duration-component)] ease-[var(--ease-scar)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {isOpen && <AdvisorConversation onClose={close} variant="panel" />}
      </div>
    </>
  );
}
