"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

const LINES = [
  "No todos los recuerdos",
  "se quedan en la cabeza.",
  "Algunos se quedan",
  "en la piel.",
];

export function ManifestoReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[var(--color-hueso)] py-28 sm:py-40">
      <div className="container-editorial grid gap-10 lg:grid-cols-2 lg:items-center">
        <div ref={ref}>
          <h2 className="font-display text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.05]">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <span
                  className={cn(
                    "block transition-all ease-[var(--ease-scar)]",
                    inView ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
                  )}
                  style={{
                    transitionDuration: "850ms",
                    transitionDelay: `${i * 110}ms`,
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>
        </div>
        <div className="flex flex-col gap-6 max-w-md">
          <p className="text-[var(--ink-muted)] text-lg leading-relaxed">
            MALA PIEL nace para convertir momentos, personas y emociones en fragancias. Cinco
            aromas. Cinco historias. Cinco formas de quedarse.
          </p>
          <Link
            href="/manifiesto"
            className="font-label text-xs underline underline-offset-4 self-start"
          >
            Leer el manifiesto
          </Link>
        </div>
      </div>
    </section>
  );
}
