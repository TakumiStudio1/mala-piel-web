import { cn } from "@/lib/cn";

/**
 * The MALA PIEL wordmark, built from real text (not an image) so it stays
 * crisp, accessible, and themeable. No definitive vector logo file was
 * supplied, so "la cicatriz" — the ~37° diagonal through the second A — is
 * reproduced with a CSS pseudo-element per the brand identity sheet.
 */
export function Wordmark({
  className,
  subtitle = false,
  ...rest
}: {
  className?: string;
  subtitle?: boolean;
} & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("inline-flex flex-col", className)} {...rest}>
      <span className="font-display flex items-baseline text-[1.35em] leading-none tracking-[0.01em]">
        <span>MAL</span>
        <span className="scar-line">A</span>
        <span>&nbsp;PIEL</span>
      </span>
      {subtitle && (
        <span className="font-label mt-1.5 text-[0.28em] leading-none">
          Perfumería de autor
        </span>
      )}
    </span>
  );
}
