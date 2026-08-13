"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { discoverySet } from "@/data/discovery-set";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";
import { cn } from "@/lib/cn";
import { CompareModal } from "@/components/collection/CompareModal";
import type { Moment, OlfactoryFamily, Presence } from "@/types/product";

const FAMILY_OPTIONS: { value: OlfactoryFamily; label: string }[] = [
  { value: "oriental-especiado", label: "Oriental especiado" },
  { value: "amaderado-seco", label: "Amaderado seco" },
  { value: "ambarado-calido", label: "Ambarado cálido" },
  { value: "acuatico-limpio", label: "Acuático limpio" },
  { value: "floral-oscuro", label: "Floral oscuro" },
];

const MOMENT_OPTIONS: { value: Moment; label: string }[] = [
  { value: "diario", label: "Diario" },
  { value: "noche", label: "Noche" },
  { value: "tarde-noche", label: "Tarde y noche" },
  { value: "ocasion", label: "Ocasión" },
];

const PRESENCE_OPTIONS: { value: Presence; label: string }[] = [
  { value: "cerca", label: "Cercana" },
  { value: "equilibrada", label: "Equilibrada" },
  { value: "expansiva", label: "Expansiva" },
];

function useToggleSet<T>() {
  const [set, setSet] = useState<Set<T>>(new Set());
  function toggle(value: T) {
    setSet((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  }
  function clear() {
    setSet(new Set());
  }
  return [set, toggle, clear] as const;
}

export function CollectionBrowser() {
  const [familyFilter, toggleFamily, clearFamily] = useToggleSet<OlfactoryFamily>();
  const [momentFilter, toggleMoment, clearMoment] = useToggleSet<Moment>();
  const [presenceFilter, togglePresence, clearPresence] = useToggleSet<Presence>();
  const [minIntensity, setMinIntensity] = useState(1);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (familyFilter.size > 0 && !familyFilter.has(p.family)) return false;
      if (momentFilter.size > 0 && !p.moment.some((m) => momentFilter.has(m))) return false;
      if (presenceFilter.size > 0 && !presenceFilter.has(p.presence)) return false;
      if (p.intensity < minIntensity) return false;
      return true;
    });
  }, [familyFilter, momentFilter, presenceFilter, minIntensity]);

  const hasActiveFilters =
    familyFilter.size > 0 || momentFilter.size > 0 || presenceFilter.size > 0 || minIntensity > 1;

  function clearFilters() {
    clearFamily();
    clearMoment();
    clearPresence();
    setMinIntensity(1);
  }

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  }

  const compareProducts = products.filter((p) => compareSlugs.includes(p.slug));

  return (
    <div>
      <div className="flex flex-wrap items-start gap-x-10 gap-y-6 mb-12 pb-8 border-b border-[var(--color-carbon)]/10">
        <FilterGroup label="Presencia">
          {PRESENCE_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              active={presenceFilter.has(opt.value)}
              onClick={() => togglePresence(opt.value)}
            >
              {opt.label}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Familia">
          {FAMILY_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              active={familyFilter.has(opt.value)}
              onClick={() => toggleFamily(opt.value)}
            >
              {opt.label}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Momento">
          {MOMENT_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              active={momentFilter.has(opt.value)}
              onClick={() => toggleMoment(opt.value)}
            >
              {opt.label}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label={`Intensidad mínima: ${minIntensity}/5`}>
          <input
            type="range"
            min={1}
            max={5}
            value={minIntensity}
            onChange={(e) => setMinIntensity(Number(e.target.value))}
            className="w-40 accent-[var(--color-granate)]"
            aria-label="Intensidad mínima"
          />
        </FilterGroup>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-label text-[0.65rem] underline underline-offset-4 self-center text-[var(--ink-muted)]"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      <p className="text-xs text-[var(--ink-muted)] mb-6" aria-live="polite">
        {filtered.length} de {products.length} fragancias
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((product) => (
          <article
            key={product.slug}
            className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-carbon)]/10 overflow-hidden bg-[var(--surface-raised)]"
          >
            <Link href={`/perfume/${product.slug}`} className="relative block aspect-[3/5]">
              <Image
                src={product.images.hero}
                alt={product.images.heroAlt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="object-cover"
              />
              {product.stock === 0 && (
                <span className="absolute top-3 left-3 font-label text-[0.6rem] bg-[var(--color-carbon)] text-[var(--color-hueso)] px-2.5 py-1 rounded-[var(--radius-sm)]">
                  Agotado
                </span>
              )}
            </Link>
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div>
                <p className="font-label text-[0.6rem] text-[var(--ink-muted)]">
                  {product.familyLabel} · Intensidad {product.intensity}/5
                </p>
                <Link href={`/perfume/${product.slug}`}>
                  <h2 className="font-display text-xl mt-1">{product.name}</h2>
                </Link>
                <p className="text-sm text-[var(--ink-muted)] mt-1">{product.claim}</p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                <span className="font-label text-xs">
                  {product.stock === 0 ? "Agotado" : formatPrice(product.price)}
                </span>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1.5 text-[0.65rem] text-[var(--ink-muted)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={compareSlugs.includes(product.slug)}
                      onChange={() => toggleCompare(product.slug)}
                      disabled={!compareSlugs.includes(product.slug) && compareSlugs.length >= 3}
                    />
                    Comparar
                  </label>
                  <button
                    type="button"
                    disabled={product.stock === 0}
                    onClick={() => addItem(product.slug)}
                    className="font-label text-[0.65rem] rounded-[var(--radius-md)] border border-[var(--color-carbon)]/25 px-3 py-2 disabled:opacity-40"
                  >
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}

        <article className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-granate)]/30 overflow-hidden bg-[var(--color-carbon)] text-[var(--color-hueso)]">
          <Link href="/discovery-set" className="relative block aspect-video">
            <Image
              src={discoverySet.images.hero}
              alt={discoverySet.images.heroAlt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              className="object-cover"
            />
          </Link>
          <div className="p-5 flex flex-col gap-3 flex-1">
            <div>
              <p className="font-label text-[0.6rem] text-[var(--color-plata)]">
                5 × 2 ml · Eau de Parfum
              </p>
              <Link href="/discovery-set">
                <h2 className="font-display text-xl mt-1">{discoverySet.name}</h2>
              </Link>
              <p className="text-sm text-[var(--color-plata)] mt-1">
                Prueba las cinco antes de elegir.
              </p>
            </div>
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
              <span className="font-label text-xs">{formatPrice(discoverySet.price)}</span>
              <button
                type="button"
                onClick={() => addItem(discoverySet.slug)}
                className="font-label text-[0.65rem] rounded-[var(--radius-md)] border border-[var(--color-hueso)]/30 px-3 py-2"
              >
                Añadir
              </button>
            </div>
          </div>
        </article>
      </div>

      {compareSlugs.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-[64] border-t border-[var(--color-carbon)]/15 bg-[var(--surface-raised)] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {compareProducts.map((p) => (
              <div key={p.slug} className="relative h-12 w-10 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-carbon)]">
                <Image src={p.images.hero} alt="" fill sizes="40px" className="object-cover" />
              </div>
            ))}
            <p className="text-xs text-[var(--ink-muted)]">
              {compareSlugs.length} de 3 seleccionadas para comparar
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setCompareSlugs([])}
              className="font-label text-[0.65rem] text-[var(--ink-muted)] underline underline-offset-4"
            >
              Vaciar
            </button>
            <button
              type="button"
              disabled={compareSlugs.length < 2}
              onClick={() => setCompareOpen(true)}
              className="font-label text-xs rounded-[var(--radius-md)] bg-[var(--color-granate)] text-[var(--color-hueso)] px-5 py-2.5 disabled:opacity-40"
            >
              Comparar
            </button>
          </div>
        </div>
      )}

      {compareOpen && compareProducts.length > 0 && (
        <CompareModal
          products={compareProducts}
          onClose={() => setCompareOpen(false)}
          onRemove={(slug) => setCompareSlugs((prev) => prev.filter((s) => s !== slug))}
        />
      )}
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="font-label text-[0.6rem] text-[var(--ink-muted)]">{label}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "font-label text-[0.65rem] rounded-[var(--radius-md)] border px-3 py-2 transition-colors",
        active
          ? "bg-[var(--color-carbon)] text-[var(--color-hueso)] border-[var(--color-carbon)]"
          : "border-[var(--color-carbon)]/20 hover:border-[var(--color-carbon)]/50",
      )}
    >
      {children}
    </button>
  );
}
