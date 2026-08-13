import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site-config";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[var(--color-carbon)] text-[var(--color-hueso)]">
      <div className="container-editorial py-16 flex flex-col gap-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[var(--color-carbon-line)] pb-16">
          <div>
            <p className="font-display text-3xl sm:text-4xl max-w-md">
              Algunas cosas merecen volver.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
          <div>
            <p className="font-label text-xs text-[var(--color-plata)] mb-4">Colección</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link href={`/perfume/${product.slug}`} className="hover:text-[var(--color-plata)]">
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/discovery-set" className="hover:text-[var(--color-plata)]">
                  Discovery Set
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-label text-xs text-[var(--color-plata)] mb-4">Marca</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/manifiesto" className="hover:text-[var(--color-plata)]">
                  Manifiesto
                </Link>
              </li>
              <li>
                <Link href="/encuentra-tu-huella" className="hover:text-[var(--color-plata)]">
                  Encuentra tu huella
                </Link>
              </li>
              <li>
                <Link href="/coleccion" className="hover:text-[var(--color-plata)]">
                  La colección
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-[var(--color-plata)]">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-label text-xs text-[var(--color-plata)] mb-4">Ayuda</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/envios-y-devoluciones" className="hover:text-[var(--color-plata)]">
                  Envíos y devoluciones
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-[var(--color-plata)]">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-[var(--color-plata)]">
                  Cookies
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-[var(--color-plata)]">
                  Términos
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-label text-xs text-[var(--color-plata)] mb-4">Síguenos</p>
            <ul className="flex flex-col gap-2.5 text-sm text-[var(--color-plata)]">
              <li>Instagram — próximamente</li>
              <li>Substack — próximamente</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
          <Wordmark className="text-sm" />
          <div className="font-label text-[0.65rem] text-[var(--color-plata)] flex flex-col sm:flex-row gap-2 sm:gap-6 sm:items-center">
            <span>España · Español</span>
            <span>
              © {YEAR} {siteConfig.legalName}
            </span>
            <a
              href={siteConfig.studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-hueso)]"
            >
              Proyecto conceptual · {siteConfig.studio.name} · {YEAR}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
