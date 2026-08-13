import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug, getRelatedProduct } from "@/data/products";
import { discoverySet } from "@/data/discovery-set";
import { siteConfig } from "@/data/site-config";
import { formatPrice } from "@/lib/format";
import { ProductGallery } from "@/components/collection/ProductGallery";
import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { AskAdvisorButton } from "@/components/advisor/AskAdvisorButton";
import { StickyAddToCart } from "@/components/collection/StickyAddToCart";
import { IntensityScale } from "@/components/ui/IntensityScale";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { TrackOnMount } from "@/components/analytics/TrackOnMount";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(props: PageProps<"/perfume/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.seo.title.replace(` | ${siteConfig.name}`, ""),
    description: product.seo.description,
    alternates: { canonical: `/perfume/${product.slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: [{ url: product.images.hero }],
    },
  };
}

const MOMENT_LABEL: Record<string, string> = {
  diario: "Cada día",
  noche: "Noche",
  "tarde-noche": "Tarde y noche",
  ocasion: "Ocasiones especiales",
};

const PRESENCE_LABEL: Record<string, string> = {
  cerca: "Cercana — se descubre al acercarse",
  equilibrada: "Equilibrada",
  expansiva: "Expansiva — llega antes que tú",
};

export default async function PerfumePage(props: PageProps<"/perfume/[slug]">) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProduct(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.descriptionShort,
        sku: product.sku,
        brand: { "@type": "Brand", name: siteConfig.name },
        image: `${siteConfig.url}${product.images.hero}`,
        offers: {
          "@type": "Offer",
          priceCurrency: product.currency,
          price: product.price,
          availability:
            product.stock > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          url: `${siteConfig.url}/perfume/${product.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Colección", item: `${siteConfig.url}/coleccion` },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `${siteConfig.url}/perfume/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)]">
      <TrackOnMount name="view_product" payload={{ slug: product.slug }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-editorial py-10 sm:py-16 grid lg:grid-cols-2 gap-10 lg:gap-16">
        <ProductGallery src={product.images.hero} alt={product.images.heroAlt} />

        <div className="flex flex-col gap-6 max-w-lg">
          <div>
            <p className="font-label text-xs text-[var(--color-granate)] mb-3">
              {product.familyLabel}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl">{product.name}</h1>
            <p className="text-lg text-[var(--ink-muted)] mt-2">{product.claim}</p>
          </div>

          <p className="leading-relaxed">{product.descriptionShort}</p>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl">
              {product.stock === 0 ? "Agotado" : formatPrice(product.price)}
            </span>
            <span className="text-sm text-[var(--ink-muted)]">
              {product.size} · {product.concentration}
            </span>
          </div>

          <div id="pdp-main-cta" className="flex flex-col sm:flex-row gap-3">
            <AddToCartButton slug={product.slug} stock={product.stock} />
            <AskAdvisorButton />
          </div>
          {product.stock === 0 && (
            <p className="text-xs text-[var(--ink-muted)]">
              Esta fragancia está agotada ahora mismo. Prueba {related.name} o descúbrela en el
              Discovery Set.
            </p>
          )}

          <div className="grid grid-cols-2 gap-6 pt-2">
            <IntensityScale label="Intensidad" value={product.intensity} />
            <div>
              <p className="font-label text-[0.6rem] text-[var(--ink-muted)] mb-2">Duración</p>
              <p className="text-sm">{product.longevity}</p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[var(--color-carbon)]/10">
            <div>
              <dt className="font-label text-[0.6rem] text-[var(--ink-muted)] mb-1.5">
                Se siente como
              </dt>
              <dd className="text-sm leading-relaxed">{product.feelsLike}</dd>
            </div>
            <div>
              <dt className="font-label text-[0.6rem] text-[var(--ink-muted)] mb-1.5">
                Llévala cuando
              </dt>
              <dd className="text-sm leading-relaxed">{product.wearWhen}</dd>
            </div>
            <div>
              <dt className="font-label text-[0.6rem] text-[var(--ink-muted)] mb-1.5">
                La huella que deja
              </dt>
              <dd className="text-sm leading-relaxed">{product.trailLeaves}</dd>
            </div>
          </dl>

          <p className="text-xs text-[var(--ink-muted)]">
            Momento: {product.moment.map((m) => MOMENT_LABEL[m]).join(", ")} · Presencia:{" "}
            {PRESENCE_LABEL[product.presence]}
          </p>
        </div>
      </div>

      <section className="bg-[var(--color-carbon)] text-[var(--color-hueso)] py-20">
        <div className="container-editorial">
          <p className="font-label text-xs text-[var(--color-plata)] mb-3">Pirámide olfativa</p>
          <h2 className="font-display text-3xl sm:text-4xl mb-12">Tres capas, una huella.</h2>
          <div className="grid sm:grid-cols-3 gap-10">
            <NoteBlock label="Salida" notes={product.notes.salida} />
            <NoteBlock label="Corazón" notes={product.notes.corazon} />
            <NoteBlock label="Fondo" notes={product.notes.fondo} />
          </div>
        </div>
      </section>

      <div className="container-editorial py-16 max-w-2xl">
        <Accordion>
          <AccordionItem title="Ingredientes y advertencias">
            <p>{product.ingredients}</p>
          </AccordionItem>
          <AccordionItem title="Envíos y devoluciones">
            <p>
              Envío estándar gratuito a partir de {formatPrice(120)}. Devoluciones aceptadas hasta
              30 días después de la entrega, con el frasco precintado.{" "}
              <Link href="/envios-y-devoluciones" className="underline underline-offset-4">
                Ver la política completa
              </Link>
              .
            </p>
          </AccordionItem>
        </Accordion>
      </div>

      <section className="border-t border-[var(--color-carbon)]/10 py-16">
        <div className="container-editorial grid sm:grid-cols-2 gap-6">
          <Link
            href={`/perfume/${related.slug}`}
            className="group flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-carbon)]/10 p-5"
          >
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-carbon)]">
              <Image
                src={related.images.hero}
                alt={related.images.heroAlt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-label text-[0.6rem] text-[var(--ink-muted)]">Si te gusta esta</p>
              <p className="font-display text-xl group-hover:text-[var(--color-granate)] transition-colors">
                {related.name}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">{related.claim}</p>
            </div>
          </Link>
          <Link
            href="/discovery-set"
            className="group flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-carbon)]/10 p-5"
          >
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-carbon)]">
              <Image
                src={discoverySet.images.hero}
                alt={discoverySet.images.heroAlt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-label text-[0.6rem] text-[var(--ink-muted)]">¿No estás segura?</p>
              <p className="font-display text-xl group-hover:text-[var(--color-granate)] transition-colors">
                Discovery Set
              </p>
              <p className="text-xs text-[var(--ink-muted)]">Prueba las cinco por {formatPrice(discoverySet.price)}</p>
            </div>
          </Link>
        </div>
      </section>

      <StickyAddToCart product={product} watchId="pdp-main-cta" />
    </div>
  );
}

function NoteBlock({ label, notes }: { label: string; notes: string[] }) {
  return (
    <div>
      <p className="font-label text-[0.65rem] text-[var(--color-plata)] mb-3">{label}</p>
      <ul className="flex flex-col gap-2">
        {notes.map((note) => (
          <li key={note} className="font-display text-xl">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}
