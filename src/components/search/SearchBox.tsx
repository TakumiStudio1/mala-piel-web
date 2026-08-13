"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { discoverySet } from "@/data/discovery-set";
import { formatPrice } from "@/lib/format";

interface SearchResult {
  slug: string;
  href: string;
  name: string;
  claim: string;
  image: string;
  imageAlt: string;
  price: number;
}

function buildIndex(): SearchResult[] {
  const productResults: SearchResult[] = products.map((p) => ({
    slug: p.slug,
    href: `/perfume/${p.slug}`,
    name: p.name,
    claim: p.claim,
    image: p.images.hero,
    imageAlt: p.images.heroAlt,
    price: p.price,
  }));
  return [
    ...productResults,
    {
      slug: discoverySet.slug,
      href: "/discovery-set",
      name: discoverySet.name,
      claim: discoverySet.claim,
      image: discoverySet.images.hero,
      imageAlt: discoverySet.images.heroAlt,
      price: discoverySet.price,
    },
  ];
}

function searchableText(product: (typeof products)[number]): string {
  return [
    product.name,
    product.claim,
    product.familyLabel,
    product.character,
    product.personality,
    ...product.notes.salida,
    ...product.notes.corazon,
    ...product.notes.fondo,
  ]
    .join(" ")
    .toLowerCase();
}

const INDEX = buildIndex();
const SEARCH_TEXT = new Map(products.map((p) => [p.slug, searchableText(p)]));

export function SearchBox({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDEX;
    return INDEX.filter((item) => {
      if (item.name.toLowerCase().includes(q) || item.claim.toLowerCase().includes(q)) {
        return true;
      }
      const text = SEARCH_TEXT.get(item.slug);
      return text ? text.includes(q) : false;
    });
  }, [query]);

  return (
    <div>
      <label htmlFor="search-input" className="sr-only">
        Buscar en MALA PIEL
      </label>
      <input
        id="search-input"
        type="search"
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Busca por nombre, nota o sensación — cuero, cálido, noche…"
        className="w-full border-b-2 border-[var(--color-carbon)] bg-transparent py-4 font-display text-2xl sm:text-3xl outline-none focus-visible:border-[var(--color-granate)]"
      />

      <p className="text-xs text-[var(--ink-muted)] mt-4" aria-live="polite">
        {results.length} resultado{results.length === 1 ? "" : "s"}
      </p>

      <ul className="mt-8 flex flex-col gap-1">
        {results.map((result) => (
          <li key={result.slug}>
            <Link
              href={result.href}
              className="flex items-center gap-4 py-4 border-b border-[var(--color-carbon)]/10 group"
            >
              <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-carbon)]">
                <Image src={result.image} alt={result.imageAlt} fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-xl group-hover:text-[var(--color-granate)] transition-colors">
                  {result.name}
                </p>
                <p className="text-sm text-[var(--ink-muted)] truncate">{result.claim}</p>
              </div>
              <span className="font-label text-xs shrink-0">{formatPrice(result.price)}</span>
            </Link>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <div className="py-16 text-center flex flex-col items-center gap-4">
          <p className="text-[var(--ink-muted)]">
            No hemos encontrado nada para &quot;{query}&quot;.
          </p>
          <Link href="/coleccion" className="font-label text-xs underline underline-offset-4">
            Ver toda la colección
          </Link>
        </div>
      )}
    </div>
  );
}
