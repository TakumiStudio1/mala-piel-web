export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)] min-h-screen">
      <div className="container-editorial py-16 max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl mb-3">{title}</h1>
        <p className="text-xs text-[var(--ink-muted)] mb-10">Última actualización: {updated}</p>
        <div className="flex flex-col gap-6 text-[var(--ink)] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5">
          {children}
        </div>
        <div className="mt-14 rounded-[var(--radius-md)] border border-[var(--color-granate)]/25 bg-[var(--color-granate)]/5 p-4 text-sm text-[var(--ink-muted)]">
          MALA PIEL es un proyecto conceptual sin actividad comercial real. Este texto es un
          ejemplo orientativo — revísalo con un profesional legal antes de usarlo en un lanzamiento
          real.
        </div>
      </div>
    </div>
  );
}
