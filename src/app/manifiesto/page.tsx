import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Manifiesto",
  description:
    "El universo de MALA PIEL: la cicatriz como código gráfico, cinco fragancias como cinco formas de quedarse, y un proyecto conceptual firmado por Takumi Studio.",
  alternates: { canonical: "/manifiesto" },
};

export default function ManifiestoPage() {
  return (
    <div className="bg-[var(--color-hueso)]">
      <header className="pt-[var(--header-h)] bg-[var(--color-carbon)] text-[var(--color-hueso)] pb-20 sm:pb-28">
        <div className="container-editorial pt-12 sm:pt-20">
          <p className="font-label text-xs text-[var(--color-plata)] mb-6">Manifiesto</p>
          <h1 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] max-w-4xl text-balance">
            No todos los recuerdos se quedan en la cabeza. Algunos se quedan en la piel.
          </h1>
          <p className="text-[var(--color-plata)] max-w-xl mt-8 text-lg leading-relaxed">
            MALA PIEL nace para convertir momentos, personas y emociones en fragancias. No vende
            perfume: vende la posibilidad de quedarse en la memoria de alguien un poco más de lo
            razonable.
          </p>
        </div>
      </header>

      <section className="container-editorial py-20 sm:py-28 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]">
          <Image
            src="/brand/manifiesto-spread.png"
            alt="Detalle macro del frasco de MALA PIEL sobre fondo negro, junto al texto: no todos los recuerdos se quedan en la cabeza, algunos se quedan en la piel."
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5 max-w-md">
          <h2 className="font-display text-3xl sm:text-4xl">Cinco aromas. Cinco historias.</h2>
          <p className="text-[var(--ink-muted)] leading-relaxed">
            Cada fragancia de la colección parte de una hora, un lugar o una emoción concreta:
            02:17 es la madrugada que no quiere terminar; PÓLVORA es la entrada sin permiso;
            ÚLTIMA COPA es la sobremesa que se alarga; PIEL MOJADA es la cercanía de cada día; NO
            ME OLVIDES es lo que queda después de una despedida.
          </p>
          <Button href="/coleccion" variant="primary" className="self-start">
            Ver la colección
          </Button>
        </div>
      </section>

      <section className="bg-[var(--color-carbon)] text-[var(--color-hueso)] py-20 sm:py-28">
        <div className="container-editorial grid lg:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-5 max-w-md order-2 lg:order-1">
            <p className="font-label text-xs text-[var(--color-plata)]">01 · Identidad</p>
            <h2 className="font-display text-3xl sm:text-4xl">La cicatriz.</h2>
            <p className="text-[var(--color-plata)] leading-relaxed">
              Una línea que atraviesa, interrumpe y permanece. El logotipo de MALA PIEL usa una
              serif editorial de alto contraste, cruzada por una diagonal de 37° a través de la
              segunda A — el gesto que convierte el logotipo en recuerdo. El mismo trazo reaparece
              en el monograma MP, partiendo la M y la P como una huella que no se borra del todo.
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] order-1 lg:order-2">
            <Image
              src="/brand/identidad-sheet.png"
              alt="Sistema de identidad de MALA PIEL: construcción del logotipo con la cicatriz diagonal de 37° a través de la segunda A, el monograma MP, y variantes de color sobre hueso, granate y carbón."
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-editorial py-20 sm:py-28 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)]">
          <Image
            src="/brand/tipografia-color-sheet.png"
            alt="Sistema tipográfico y de color de MALA PIEL: serif editorial de alto contraste, sans neutra para información, y la paleta carbón, hueso, granate y plata."
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5 max-w-md">
          <p className="font-label text-xs text-[var(--color-granate)]">02 · Sistema visual</p>
          <h2 className="font-display text-3xl sm:text-4xl">Serif que siente. Sans que ordena.</h2>
          <p className="text-[var(--ink-muted)] leading-relaxed">
            La serif construye la voz emocional; la sans organiza la información. El contraste
            entre ambas define el ritmo de la marca: carbón para la estructura, hueso para la
            respiración, granate para la emoción y plata para el reflejo.
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-carbon)] text-[var(--color-hueso)] py-20 sm:py-28">
        <div className="container-editorial">
          <p className="font-label text-xs text-[var(--color-plata)] mb-3">03 · Dirección de arte</p>
          <h2 className="font-display text-3xl sm:text-4xl mb-10 max-w-lg">
            Cinco historias. Una misma huella.
          </h2>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)]">
            <Image
              src="/brand/direccion-de-arte.png"
              alt="Las cinco fragancias de MALA PIEL fotografiadas cada una en su propio entorno: 02:17 junto a una copa de vino, PÓLVORA en un haz de luz sobre superficie oscura, ÚLTIMA COPA en un bar con luz ámbar, PIEL MOJADA sobre mármol húmedo, NO ME OLVIDES sobre un espejo con pétalos oscuros."
              fill
              sizes="90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-editorial py-20 sm:py-28 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)]">
          <Image
            src="/brand/ritual-unboxing.png"
            alt="El ritual de apertura de MALA PIEL: bolsa de papel hueso, caja envuelta en papel estampado con el monograma MP y sellada con un adhesivo granate, y tarjetas de agradecimiento."
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5 max-w-md">
          <p className="font-label text-xs text-[var(--color-granate)]">04 · Experiencia</p>
          <h2 className="font-display text-3xl sm:text-4xl">El ritual de quedarse.</h2>
          <p className="text-[var(--ink-muted)] leading-relaxed">
            Desde el primer contacto, cada material prolonga la historia de la fragancia: elegir,
            envolver, descubrir, recordar. El papel de algodón, el sello de cera granate y la nota
            escrita a mano no son un extra — son parte de la fragancia antes de olerla.
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-carbon)] text-[var(--color-hueso)] py-20 sm:py-28">
        <div className="container-editorial grid lg:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-5 max-w-md order-2 lg:order-1">
            <p className="font-label text-xs text-[var(--color-plata)]">05 · Campaña</p>
            <h2 className="font-display text-3xl sm:text-4xl">La ciudad también recuerda.</h2>
            <p className="text-[var(--color-plata)] leading-relaxed">
              Tres formatos, tres momentos, una misma huella: la valla de madrugada, la marquesina
              de noche, el cartel arrancado por la mañana. MALA PIEL no interrumpe la ciudad — se
              queda pegada a ella, como el recuerdo que no se despega del todo.
            </p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)] order-1 lg:order-2">
            <Image
              src="/brand/campana-exterior.png"
              alt="Campaña exterior de MALA PIEL: valla publicitaria de 02:17 al amanecer, marquesina de PÓLVORA de noche bajo la lluvia, y carteles de PIEL MOJADA pegados y desgastados sobre un muro de hormigón."
              fill
              sizes="90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-editorial py-20 sm:py-28">
        <p className="font-label text-xs text-[var(--color-granate)] mb-3">06 · Espacio de marca</p>
        <h2 className="font-display text-3xl sm:text-4xl mb-10 max-w-lg">
          Entrar. Descubrir. Quedarse.
        </h2>
        <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)]">
          <Image
            src="/brand/espacio-de-marca.png"
            alt="Espacio conceptual de retail de MALA PIEL: pared granate con nichos de luz exponiendo las cinco fragancias, una línea de neón diagonal con el texto SE QUEDA, y un mostrador de acero para elegir y comprar."
            fill
            sizes="90vw"
            className="object-cover"
          />
        </div>
        <p className="text-[var(--ink-muted)] max-w-xl mt-8 leading-relaxed">
          Una identidad que pasa del frasco al espacio: cinco fragancias en nichos de luz, un
          recorrido olfativo en el centro, y una compra íntima, sin distracciones. El espacio de
          marca es, todavía, un ejercicio conceptual — no existe una tienda física de MALA PIEL.
        </p>
      </section>

      <section className="relative bg-[var(--color-carbon)] text-[var(--color-hueso)] py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/brand/cierre-se-queda.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative container-editorial flex flex-col items-start gap-6">
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)]">Gracias por quedarte.</h2>
          <p className="text-[var(--color-plata)] max-w-md">
            Identidad, packaging y dirección de arte para una marca construida desde el recuerdo.
            Proyecto conceptual · 2026.
          </p>
          <p className="font-label text-xs text-[var(--color-plata)]">
            Dirección creativa y diseño ·{" "}
            <a
              href={siteConfig.studio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-hueso)] underline underline-offset-4"
            >
              {siteConfig.studio.name}
            </a>
          </p>
          <Button href="/coleccion" variant="inverse">
            Descubrir la colección
          </Button>
        </div>
      </section>

      <section className="container-editorial py-16 text-sm text-[var(--ink-muted)] max-w-2xl">
        <p>
          MALA PIEL es un proyecto conceptual de perfumería sin producción ni venta real. Las
          fórmulas, precios y datos de stock son ficticios y existen para dar cuerpo a esta
          demostración. Consulta la{" "}
          <Link href="/privacidad" className="underline underline-offset-4">
            política de privacidad
          </Link>{" "}
          y los{" "}
          <Link href="/terminos" className="underline underline-offset-4">
            términos
          </Link>{" "}
          para más contexto.
        </p>
      </section>
    </div>
  );
}
