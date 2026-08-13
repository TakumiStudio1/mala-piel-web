import Link from "next/link";
import { products } from "@/data/products";

export function PersonalitiesEditorial() {
  return (
    <section className="bg-[var(--color-hueso)] py-24 sm:py-32">
      <div className="container-editorial">
        <p className="font-label text-xs text-[var(--color-granate)] mb-4">Cinco personalidades</p>
        <h2 className="font-display text-4xl sm:text-5xl max-w-xl mb-14 text-balance">
          No hay una MALA PIEL. Hay cinco.
        </h2>
        <ul className="flex flex-col">
          {products.map((product) => (
            <li
              key={product.slug}
              className="border-t border-[var(--color-carbon)]/12 last:border-b group"
            >
              <Link
                href={`/perfume/${product.slug}`}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-7"
              >
                <span className="font-display text-3xl sm:text-4xl w-full sm:w-64 shrink-0 group-hover:text-[var(--color-granate)] transition-colors">
                  {product.name}
                </span>
                <span className="text-lg sm:text-xl text-[var(--ink-muted)] flex-1">
                  {product.personality}
                </span>
                <span className="font-label text-xs text-[var(--ink-muted)] shrink-0">
                  {product.familyLabel}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
