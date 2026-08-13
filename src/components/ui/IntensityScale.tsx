export function IntensityScale({ value, max = 5, label }: { value: number; max?: number; label: string }) {
  return (
    <div>
      <p className="font-label text-[0.6rem] text-[var(--ink-muted)] mb-2">
        {label}: {value}/{max}
      </p>
      <div className="flex gap-1.5" role="img" aria-label={`${label}: ${value} de ${max}`}>
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={
              i < value
                ? "h-2 w-6 rounded-full bg-[var(--color-granate)]"
                : "h-2 w-6 rounded-full bg-[var(--color-carbon)]/12"
            }
          />
        ))}
      </div>
    </div>
  );
}
