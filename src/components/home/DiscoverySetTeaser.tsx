import Image from "next/image";
import { discoverySet } from "@/data/discovery-set";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function DiscoverySetTeaser() {
  return (
    <section className="bg-[var(--color-carbon)] text-[var(--color-hueso)]">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-video lg:self-center">
          <Image
            src={discoverySet.images.hero}
            alt={discoverySet.images.heroAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-6 p-10 sm:p-16">
          <p className="font-label text-xs text-[var(--color-plata)]">Discovery Set</p>
          <h2 className="font-display text-4xl sm:text-5xl text-balance">{discoverySet.name}.</h2>
          <p className="text-[var(--color-plata)] max-w-md leading-relaxed">
            {discoverySet.descriptionShort}
          </p>
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl">{formatPrice(discoverySet.price)}</span>
            <span className="text-sm text-[var(--color-plata)]">{discoverySet.size}</span>
          </div>
          <p className="text-xs text-[var(--color-plata)] max-w-md">
            Descuenta los {formatPrice(discoverySet.redemptionValue)} del set al comprar después
            un frasco de 50&nbsp;ml, con el código{" "}
            <span className="text-[var(--color-hueso)]">{discoverySet.redemptionCode}</span>.
          </p>
          <Button href="/discovery-set" variant="inverse" className="self-start">
            Descubrir el set
          </Button>
        </div>
      </div>
    </section>
  );
}
