"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";
import type { OlfactoryFamily } from "@/types/product";

const FAMILY_TINT: Record<OlfactoryFamily, string> = {
  "oriental-especiado": "rgba(120, 30, 45, 0.35)",
  "amaderado-seco": "rgba(120, 120, 120, 0.3)",
  "ambarado-calido": "rgba(199, 134, 63, 0.32)",
  "acuatico-limpio": "rgba(90, 120, 140, 0.28)",
  "floral-oscuro": "rgba(90, 45, 90, 0.32)",
};

export function CollectionGallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const index = cardRefs.current.findIndex((el) => el === visible.target);
          if (index >= 0) setActiveIndex(index);
        }
      },
      { root: scroller, threshold: [0.5, 0.75, 1] },
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Let mouse-wheel vertical intent scroll the row horizontally on desktop —
  // gives the "horizontal gallery" feel without a full scroll-jacked pin.
  // Needs a native listener: React's synthetic onWheel is passive, so
  // preventDefault() inside it is silently ignored.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    function handleWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const el = scrollerRef.current;
      if (!el) return;
      const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }

    scroller.addEventListener("wheel", handleWheel, { passive: false });
    return () => scroller.removeEventListener("wheel", handleWheel);
  }, []);

  const activeFamily = products[activeIndex]?.family ?? products[0].family;

  return (
    <section className="relative bg-[var(--color-carbon)] py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-colors duration-700 ease-[var(--ease-scar)]"
        style={{
          background: `radial-gradient(60% 60% at 50% 40%, ${FAMILY_TINT[activeFamily]}, transparent 70%)`,
        }}
      />
      <div className="relative container-editorial mb-12 flex items-end justify-between gap-4">
        <div>
          <p className="font-label text-xs text-[var(--color-plata)] mb-3">La colección</p>
          <h2 className="font-display text-4xl sm:text-5xl text-[var(--color-hueso)]">
            Cinco historias. Una misma huella.
          </h2>
        </div>
        <Link
          href="/coleccion"
          className="hidden sm:inline font-label text-xs text-[var(--color-hueso)] underline underline-offset-4 shrink-0"
        >
          Ver toda la colección
        </Link>
      </div>

      <div
        ref={scrollerRef}
        className="relative flex gap-5 overflow-x-auto px-[max(1.25rem,calc((100vw-90rem)/2+1.25rem))] pb-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin]"
      >
        {products.map((product, index) => (
          <div
            key={product.slug}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="group shrink-0 w-[78vw] sm:w-[22rem] snap-start rounded-[var(--radius-lg)] border border-[var(--color-carbon-line)] bg-[var(--color-carbon-soft)] overflow-hidden"
          >
            <Link
              href={`/perfume/${product.slug}`}
              className="relative block aspect-[3/5] overflow-hidden"
            >
              <Image
                src={product.images.hero}
                alt={product.images.heroAlt}
                fill
                sizes="(min-width: 640px) 22rem, 78vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-scar)] group-hover:scale-[1.03]"
              />
            </Link>
            <div className="p-5 flex flex-col gap-3">
              <div>
                <p className="font-label text-[0.65rem] text-[var(--color-plata)]">
                  {product.familyLabel} · Intensidad {product.intensity}/5
                </p>
                <Link href={`/perfume/${product.slug}`}>
                  <h3 className="font-display text-2xl text-[var(--color-hueso)] mt-1">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm text-[var(--color-plata)] mt-1">{product.claim}</p>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="font-label text-xs text-[var(--color-hueso)]">
                  {product.stock === 0 ? "Agotado" : formatPrice(product.price)}
                </span>
                <button
                  type="button"
                  disabled={product.stock === 0}
                  onClick={() => addItem(product.slug)}
                  className="font-label text-[0.65rem] rounded-[var(--radius-md)] border border-[var(--color-hueso)]/30 px-3.5 py-2 text-[var(--color-hueso)] disabled:opacity-40"
                >
                  {product.stock === 0 ? "Agotado" : "Añadir"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative container-editorial mt-6 flex sm:hidden">
        <Link href="/coleccion" className="font-label text-xs text-[var(--color-hueso)] underline underline-offset-4">
          Ver toda la colección
        </Link>
      </div>
    </section>
  );
}
