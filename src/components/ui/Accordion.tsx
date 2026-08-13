"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className="border-t border-[var(--color-carbon)]/12 last:border-b">
      <h3>
        <button
          type="button"
          id={`${id}-trigger`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between py-5 text-left"
        >
          <span className="font-label text-xs">{title}</span>
          <span
            aria-hidden="true"
            className={cn(
              "text-lg transition-transform duration-[var(--duration-micro)] ease-[var(--ease-scar)]",
              open && "rotate-45",
            )}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        hidden={!open}
        className="pb-5 text-sm text-[var(--ink-muted)] leading-relaxed"
      >
        {children}
      </div>
    </div>
  );
}

export function Accordion({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
