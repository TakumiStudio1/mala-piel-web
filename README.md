# MALA PIEL — Perfumería de autor

Proyecto conceptual de ecommerce para MALA PIEL, una perfumería nicho unisex
ficticia. Dirección creativa y diseño: **Takumi Studio**. Construido con
Next.js 16 (App Router), TypeScript estricto y Tailwind CSS v4.

> Todo el catálogo, precios, stock y fórmulas son ficticios. No existe pago,
> envío ni backend reales — ver [«Qué es demo y qué falta»](#qué-es-demo-y-qué-falta-para-vender-de-verdad).

## Instalación

```bash
npm install
npm run dev       # http://localhost:3000
```

Otros comandos:

```bash
npm run build      # build de producción
npm run start       # sirve el build de producción
npm run lint         # ESLint
npm run typecheck # tsc --noEmit
npm run test          # Vitest (unit)
npm run test:watch  # Vitest en modo watch
npm run e2e            # Playwright (construye y arranca el sitio en :3100)
```

## Arquitectura

```
src/
├── app/                    # Rutas (App Router). Cada carpeta = una ruta.
│   ├── perfume/[slug]/     # Ficha de producto
│   ├── api/                # Route handlers: advisor, newsletter, contact
│   └── ...                 # coleccion, discovery-set, carrito, checkout, etc.
├── components/
│   ├── brand/               # Wordmark y monograma (texto real, no imágenes)
│   ├── commerce/            # Carrito, checkout, botones de compra
│   ├── advisor/              # LA HUELLA: panel, conversación, recomendación
│   ├── motion/                 # Secuencia de scroll del hero (canvas + GSAP)
│   ├── collection/           # Galería, filtros, comparador, sticky CTA
│   ├── home/                    # Secciones de la home
│   └── ui/                        # Botón, acordeón, escala de intensidad…
├── data/                    # products.ts, discovery-set.ts, site-config.ts
├── lib/
│   ├── commerce/              # Totales, validación de código, checkout schema
│   ├── advisor/                 # Motor de recomendación local + proveedor IA
│   ├── analytics/              # Capa de eventos desacoplada
│   └── scroll-sequence/     # Helpers de la secuencia de 56 frames
├── stores/                  # Zustand: carrito, consentimiento, asesor
└── types/                   # Esquemas Zod + tipos (product, commerce, advisor)
public/
├── brand/                  # Piezas del brand book (manifiesto, identidad…)
├── products/                # Foto de cada fragancia + discovery set
└── sequences/mala-piel/  # Los 56 frames reales de ÚLTIMA COPA
```

## Dónde cambiar cosas

- **Productos, precios, notas, stock:** `src/data/products.ts` — un único
  array tipado y validado con Zod (`src/types/product.ts`). Cambia un campo
  ahí y se propaga a la home, colección, ficha, buscador, JSON-LD y al motor
  del asesor.
- **Discovery Set:** `src/data/discovery-set.ts`.
- **Textos de marca, envío gratis, moneda:** `src/data/site-config.ts`.
- **Colores, tipografía, easing, radios:** variables CSS en
  `src/app/globals.css` (`@theme inline`) y `src/lib/fonts.ts`.
- **Frames de la secuencia de scroll:** `public/sequences/mala-piel/frames/`
  — mantén el patrón `frame-001.webp`…`frame-056.webp`. La lógica de carga
  vive en `src/lib/scroll-sequence/frames.ts`.

## Asesor olfativo — LA HUELLA

Dos modos, mismo endpoint (`/api/advisor`), mismo cliente:

- **`local` (por defecto):** motor determinista en
  `src/lib/advisor/engine.ts`. Sin claves, sin red, 100% testeable
  (`src/lib/advisor/engine.test.ts`). Puntúa cada fragancia por familia,
  ocasión, presencia y notas a evitar; nunca usa aleatoriedad.
- **`openai`:** activa con `ADVISOR_PROVIDER=openai` y `OPENAI_API_KEY` en
  `.env.local`. El modelo solo puede elegir slugs reales del catálogo — si
  alucina un slug, devuelve un JSON inválido, o la API falla, el servidor
  cae automáticamente al motor local sin mostrar ningún error técnico al
  usuario (ver `src/app/api/advisor/route.ts`).

La clave de API vive solo en el servidor (`src/lib/advisor/provider.ts`
importa `server-only`) — nunca llega al navegador.

## Comercio: qué es demo y qué falta para vender de verdad

**Funciona ahora mismo, sin credenciales:**

- Catálogo, carrito (persistido en `localStorage`), cálculo de totales,
  envío gratis a partir de un umbral, código de descuento del Discovery Set.
- Checkout con validación real de formulario (Zod) que termina en una
  confirmación de pedido — **no se cobra nada ni se llama a ninguna
  pasarela de pago.**
- Newsletter y formulario de contacto: validan y responden de verdad, pero
  no envían emails ni persisten nada (ver los `route.ts` en `src/app/api/`).

**Para vender de verdad**, implementa `CommerceProvider`
(`src/types/commerce.ts`) contra un backend real y sustituye
`src/lib/commerce/provider.ts`:

- **Shopify Storefront API + Shopify Checkout** (recomendado): añade
  `SHOPIFY_STORE_DOMAIN` y `SHOPIFY_STOREFRONT_TOKEN`, crea un cliente
  Storefront, mapea productos por `sku`, y en `/checkout` crea un
  `checkoutUrl` de Shopify y redirige en vez de mostrar el formulario local.
- **Stripe Checkout** (catálogo pequeño): añade `STRIPE_SECRET_KEY` y
  `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, crea una Checkout Session desde un
  route handler con los `line_items` del carrito, y redirige a
  `session.url` en vez de `CheckoutForm`.

En ambos casos, el resto de la UI (colección, fichas, asesor, comparador)
no necesita cambiar — solo la capa de commerce y el paso final del
checkout.

## Desplegar

Optimizado para Vercel:

```bash
vercel
```

O cualquier hosting compatible con Next.js (`next build && next start`).
Variables recomendadas en producción: `NEXT_PUBLIC_SITE_URL` (dominio real,
para metadata/sitemap/robots correctos).

## Calidad — verificado antes de entregar

- `npm run lint` → limpio.
- `npm run typecheck` → limpio.
- `npm run test` → 27 tests unitarios (motor del asesor, totales del
  carrito, persistencia del store) en verde.
- `npm run build` → build de producción correcto, 27 rutas.
- `npm run e2e` → 4 tests Playwright en Chromium y WebKit móvil: flujo
  completo asesor → recomendación → ficha → carrito → checkout demo, más
  filtros de colección y buscador.

## Mejoras futuras (si aportan valor real)

- Conectar Shopify/Stripe (ver arriba) para vender de verdad.
- Cuentas de cliente reales (Shopify Customer Accounts o Auth.js).
- Persistir la newsletter/contacto en un ESP real (Resend, Klaviyo…).
- Tests de contraste automatizados (axe-core) integrados en CI.

---

Proyecto conceptual · Takumi Studio · 2026
