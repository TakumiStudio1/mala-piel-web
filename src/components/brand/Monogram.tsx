import { cn } from "@/lib/cn";

/** The MP monogram — used as a compact mark (advisor trigger, favicon-scale UI). */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-display relative inline-flex items-center leading-none", className)}
      aria-hidden="true"
    >
      <span>M</span>
      <span className="-mx-[0.05em] inline-block rotate-[20deg] scale-y-125 opacity-80">/</span>
      <span>P</span>
    </span>
  );
}
