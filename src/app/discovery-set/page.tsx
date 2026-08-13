import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { discoverySet } from "@/data/discovery-set";
import { getAllProducts } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { formatPrice } from "@/lib/format";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { TrackOnMount } from "@/components/analytics/TrackOnMount";

export const metadata: Metadata = {
  title: "Discovery Set",
  description: discoverySet.seo.description,
  alternates: { canonical: "/discovery-set" },
};

export default function DiscoverySetPage() {
  const products = getAllProducts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: discoverySet.name,
        description: discoverySet.descriptionShort,
        sku: discoverySet.sku,
        brand: { "@type": "Brand", name: siteConfig.name },
        image: `${siteConfig.url}${discoverySet.images.hero}`,
        offers: {
          "@type": "Offer",
          priceCurrency: discoverySet.currency,
          price: discoverySet.price,
          availability: "https://schema.org/InStock",
          url: `${siteConfig.url}/discovery-set`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Discovery Set",
            item: `${siteConfig.url}/discovery-set`,
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)]">
      <TrackOnMount name="discovery_set_view" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-editorial py-10 sm:py-16 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-carbon)] lg:self-center">
          <Image
            src={discoverySet.images.hero}
            alt={discoverySet.images.heroAlt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6 max-w-lg">
          <div>
            <p className="font-label text-xs text-[var(--color-granate)] mb-3">Discovery Set</p>
            <h1 className="font-display text-4xl sm:text-5xl">{discoverySet.name}.</h1>
            <p className="text-lg text-[var(--ink-muted)] mt-2">{discoverySet.claim}</p>
          </div>

          <p className="leading-relaxed">{discoverySet.story}</p>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl">{formatPrice(discoverySet.price)}</span>
            <span className="text-sm text-[var(--ink-muted)]">{discoverySet.size}</span>
          </div>

          <AddToCartButton slug={discoverySet.slug} stock={discoverySet.stock} />

          <div className="rounded-[var(--radius-md)] border border-[var(--color-carbon)]/12 p-4 text-sm">
            <p className="font-label text-[0.6rem] text-[var(--ink-muted)] mb-2">
              Cómo funciona el descuento
            </p>
            <p className="text-[var(--ink-muted)] leading-relaxed">
              Cuando decidas comprar un frasco de 50&nbsp;ml, descuenta el precio de este set
              usando el código{" "}
              <span className="text-[var(--ink)] font-medium">
                {discoverySet.redemptionCode}
              </span>{" "}
              en el carrito — te restamos {formatPrice(discoverySet.redemptionValue)}.
            </p>
          </div>
        </div>
      </div>

      <section className="bg-[var(--color-carbon)] text-[var(--color-hueso)] py-20">
        <div className="container-editorial">
          <p className="font-label text-xs text-[var(--color-plata)] mb-3">Contenido</p>
          <h2 className="font-display text-3xl sm:text-4xl mb-12">
            Cinco muestras de 2&nbsp;ml, una por fragancia.
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-5">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/perfume/${product.slug}`}
                className="group flex flex-col gap-3"
              >
                <div className="relative aspect-[3/5] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-carbon-soft)]">
                  <Image
                    src={product.images.hero}
                    alt={product.images.heroAlt}
                    fill
                    sizes="(min-width: 640px) 18vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-scar)] group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <p className="font-display text-lg group-hover:text-[var(--color-plata)] transition-colors">
                    {product.name}
                  </p>
                  <p className="text-xs text-[var(--color-plata)]">{product.familyLabel}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-[var(--color-carbon)]/10">
        <div className="container-editorial grid sm:grid-cols-3 gap-8 max-w-3xl">
          <Detail label="Papel de algodón" text="Estuche forrado, ritual de apertura propio." />
          <Detail label="Tela granate" text="El color de la emoción, en cada detalle textil." />
          <Detail label="Acero ahumado" text="Bandeja interior que sostiene los cinco frascos." />
        </div>
      </section>
    </div>
  );
}

function Detail({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="font-label text-xs text-[var(--color-granate)] mb-2">{label}</p>
      <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{text}</p>
    </div>
  );
}
