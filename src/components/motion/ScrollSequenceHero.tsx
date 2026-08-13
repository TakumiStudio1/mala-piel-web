"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  buildDesktopFrameList,
  buildMobileFrameList,
  priorityIndices,
} from "@/lib/scroll-sequence/frames";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice } from "@/lib/format";
import { trackEvent } from "@/lib/analytics/events";
import type { Product } from "@/types/product";

const STAGE_COUNT = 4;

function stageStyle(progress: number, index: number): { opacity: number; translate: number } {
  const size = 1 / STAGE_COUNT;
  const start = index * size;
  const end = start + size;
  const fade = size * 0.32;

  let opacity = 0;
  if (progress >= start - fade && progress <= end + fade) {
    if (progress < start) opacity = (progress - (start - fade)) / fade;
    else if (progress > end) opacity = 1 - (progress - end) / fade;
    else opacity = 1;
  }
  opacity = Math.max(0, Math.min(1, opacity));
  return { opacity, translate: (1 - opacity) * 14 };
}

export function ScrollSequenceHero({ product }: { product: Product }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [posterVisible, setPosterVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = motionQuery.matches;
    setReduceMotion(isReduced);

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const frameUrls = isMobile ? buildMobileFrameList() : buildDesktopFrameList();
    const images: (HTMLImageElement | undefined)[] = new Array(frameUrls.length);
    const failed = new Set<number>();
    let lastDrawnIndex = 0;
    let cancelled = false;
    let ctx: CanvasRenderingContext2D | null = canvas.getContext("2d", { alpha: false });

    const loadImage = (index: number): Promise<void> => {
      if (images[index] || failed.has(index)) return Promise.resolve();
      return new Promise((resolve) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = frameUrls[index];
        img.onload = () => {
          if (!cancelled) images[index] = img;
          resolve();
        };
        img.onerror = () => {
          failed.add(index);
          resolve();
        };
      });
    };

    const nearestLoaded = (index: number): number => {
      if (images[index]) return index;
      for (let d = 1; d < images.length; d++) {
        if (images[index - d]) return index - d;
        if (images[index + d]) return index + d;
      }
      return lastDrawnIndex;
    };

    const drawFrame = (index: number) => {
      if (!ctx) return;
      const resolvedIndex = images[index] ? index : nearestLoaded(index);
      const img = images[resolvedIndex];
      if (!img) return;
      lastDrawnIndex = resolvedIndex;

      const canvasRatio = canvas.width / canvas.height;
      const imageRatio = img.naturalWidth / img.naturalHeight;
      let width: number;
      let height: number;
      let x: number;
      let y: number;
      if (imageRatio > canvasRatio) {
        height = canvas.height;
        width = height * imageRatio;
        x = (canvas.width - width) / 2;
        y = 0;
      } else {
        width = canvas.width;
        height = width / imageRatio;
        x = 0;
        y = (canvas.height - height) / 2;
      }
      ctx.fillStyle = "#0e0e0e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, width, height);
    };

    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      drawFrame(lastDrawnIndex);
    };

    const applyProgress = (progress: number) => {
      const frameIndex = Math.min(
        images.length - 1,
        Math.round(progress * (images.length - 1)),
      );
      drawFrame(frameIndex);

      stageRefs.current.forEach((el, i) => {
        if (!el) return;
        const { opacity, translate } = stageStyle(progress, i);
        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${translate}px)`;
        el.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
      });
    };

    const priority = priorityIndices(frameUrls.length);

    let scrollTriggerInstance: { kill: () => void } | null = null;

    async function init() {
      await Promise.all(priority.map(loadImage));
      if (cancelled) return;

      resizeCanvas();
      setPosterVisible(false);

      if (isReduced) {
        applyProgress(1);
        return;
      }

      // Background-load the rest without blocking interaction.
      (async () => {
        for (let i = 0; i < frameUrls.length; i++) {
          if (cancelled) return;
          await loadImage(i);
        }
      })();

      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        onUpdate: (self) => applyProgress(self.progress),
      });
      scrollTriggerInstance = trigger;
      applyProgress(0);

      window.addEventListener("resize", resizeCanvas);
    }

    void init();

    return () => {
      cancelled = true;
      ctx = null;
      window.removeEventListener("resize", resizeCanvas);
      scrollTriggerInstance?.kill();
    };
  }, []);

  const heroSlug = product.slug;

  return (
    <section
      ref={sectionRef}
      className="relative h-[280vh] md:h-[500vh] bg-[var(--color-carbon)]"
      aria-label={`${product.name} — secuencia visual. ${product.claim}`}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {posterVisible && (
          <Image
            src={product.images.hero}
            alt={product.images.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={`${product.name}: frasco sobre agua negra, ${product.claim}`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-carbon)]/85 via-[var(--color-carbon)]/25 to-transparent"
        />

        <div className="relative z-10 flex h-full items-end sm:items-center">
          <div className="container-editorial w-full pb-16 sm:pb-0">
            <div className="relative max-w-md min-h-[15rem] sm:min-h-[17rem]">
              <div
                ref={(el) => {
                  stageRefs.current[0] = el;
                }}
                className="absolute top-0 left-0 right-0 will-change-transform"
                style={{ opacity: 0 }}
              >
                <p className="font-label text-xs text-[var(--color-plata)] mb-4">
                  {product.familyLabel}
                </p>
                <h1 className="font-display text-5xl sm:text-6xl text-[var(--color-hueso)]">
                  {product.name}
                </h1>
              </div>
              <div
                ref={(el) => {
                  stageRefs.current[1] = el;
                }}
                className="absolute top-0 left-0 right-0 will-change-transform"
                style={{ opacity: 0 }}
              >
                <p className="font-display text-4xl sm:text-5xl text-[var(--color-hueso)] text-balance">
                  Hay noches que no terminan.
                </p>
              </div>
              <div
                ref={(el) => {
                  stageRefs.current[2] = el;
                }}
                className="absolute top-0 left-0 right-0 will-change-transform"
                style={{ opacity: 0 }}
              >
                <p className="font-display text-4xl sm:text-5xl text-[var(--color-hueso)] text-balance">
                  {product.claim}
                </p>
              </div>
              <div
                ref={(el) => {
                  stageRefs.current[3] = el;
                }}
                className="absolute top-0 left-0 right-0 will-change-transform flex flex-col gap-5"
                style={{ opacity: 0 }}
              >
                <p className="font-display text-3xl text-[var(--color-hueso)]">
                  {formatPrice(product.price)}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/perfume/${heroSlug}`}
                    onClick={() => trackEvent("view_product", { slug: heroSlug })}
                    className="font-label text-xs rounded-[var(--radius-md)] bg-[var(--color-hueso)] text-[var(--color-carbon)] px-6 py-3.5"
                  >
                    Descubrir la fragancia
                  </Link>
                  <button
                    type="button"
                    onClick={() => addItem(heroSlug)}
                    disabled={product.stock === 0}
                    className="font-label text-xs rounded-[var(--radius-md)] border border-[var(--color-hueso)]/40 text-[var(--color-hueso)] px-6 py-3.5 disabled:opacity-40"
                  >
                    Añadir al carrito
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {reduceMotion && (
          <p className="sr-only">
            Se muestra la imagen final de la secuencia porque tu sistema prefiere movimiento
            reducido.
          </p>
        )}
      </div>
    </section>
  );
}
