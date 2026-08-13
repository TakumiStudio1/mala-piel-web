"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/data/products";
import { discoverySet } from "@/data/discovery-set";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";
import { Button } from "@/components/ui/Button";
import type { AdvisorResult } from "@/types/advisor";

export function RecommendationCard({
  result,
  onCompare,
  comparing,
  onClose,
}: {
  result: AdvisorResult;
  onCompare: () => void;
  comparing: boolean;
  onClose?: () => void;
}) {
  const primary = getProductBySlug(result.primarySlug);
  const secondary = result.secondarySlug ? getProductBySlug(result.secondarySlug) : undefined;
  const addItem = useCartStore((s) => s.addItem);

  if (!primary) return null;

  const showDiscoverySet = result.suggestedAction === "discovery-set";

  return (
    <div className="flex flex-col gap-5">
      <p className="font-display text-xl leading-snug text-balance">{result.message}</p>

      <div className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--color-hueso)]/15 p-4">
        <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-black/30">
          <Image src={primary.images.hero} alt={primary.images.heroAlt} fill sizes="96px" className="object-cover" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-lg">{primary.name}</p>
            <span className="font-label text-[0.6rem] text-[var(--color-plata)]">
              {result.primaryAffinity}% afinidad
            </span>
          </div>
          <p className="text-xs text-[var(--color-plata)]">{primary.claim}</p>
          <ul className="flex flex-col gap-0.5 mt-1">
            {result.reasons.map((reason) => (
              <li key={reason} className="text-xs text-[var(--color-hueso)]/85">
                · {reason}
              </li>
            ))}
          </ul>
          {primary.stock === 0 ? (
            <p className="text-xs text-[var(--color-plata)] mt-1">Agotado ahora mismo.</p>
          ) : (
            <p className="font-label text-xs mt-1">{formatPrice(primary.price)}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Button href={`/perfume/${primary.slug}`} variant="inverse" onClick={onClose}>
          Ver perfume
        </Button>
        <Button
          variant="outline-inverse"
          disabled={primary.stock === 0}
          onClick={() => addItem(primary.slug)}
        >
          {primary.stock === 0 ? "Agotado" : "Añadir al carrito"}
        </Button>
        {secondary && (
          <Button variant="ghost" onClick={onCompare}>
            {comparing ? "Ocultar comparación" : "Comparar con la alternativa"}
          </Button>
        )}
      </div>

      {comparing && secondary && (
        <div className="grid grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-[var(--color-hueso)]/15 p-4 text-xs">
          <div>
            <p className="font-label text-[0.6rem] text-[var(--color-plata)] mb-1">{primary.name}</p>
            <p>{primary.character}</p>
            <p className="mt-2 text-[var(--color-plata)]">Intensidad {primary.intensity}/5</p>
          </div>
          <div>
            <p className="font-label text-[0.6rem] text-[var(--color-plata)] mb-1">{secondary.name}</p>
            <p>{secondary.character}</p>
            <p className="mt-2 text-[var(--color-plata)]">Intensidad {secondary.intensity}/5</p>
            <Link href={`/perfume/${secondary.slug}`} className="underline underline-offset-4 mt-2 inline-block">
              Ver {secondary.name}
            </Link>
          </div>
        </div>
      )}

      <div className="border-t border-[var(--color-hueso)]/10 pt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-9 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-black/30">
            <Image src={discoverySet.images.hero} alt="" fill sizes="36px" className="object-cover" />
          </div>
          <p className="text-xs text-[var(--color-plata)] max-w-[14rem]">
            {showDiscoverySet
              ? "Buena decisión: pruébalas las cinco antes de comprometerte."
              : "¿No estás segura? Prueba las cinco con el Discovery Set."}
          </p>
        </div>
        <Button href="/discovery-set" variant="ghost" onClick={onClose}>
          Ver set
        </Button>
      </div>
    </div>
  );
}
