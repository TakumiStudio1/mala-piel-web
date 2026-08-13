import { productSchema, type Product } from "@/types/product";

/**
 * The MALA PIEL catalog. Everything the site renders — collection grid,
 * PDPs, the advisor's scoring engine, JSON-LD — reads from this file.
 * Swap this for a Shopify/CMS fetch later; keep the shape valid against
 * `productSchema` and nothing downstream needs to change.
 *
 * Fictional notes/olfactory direction — conceptual project, not real
 * perfumery formulas.
 */
const rawProducts: Product[] = [
  {
    slug: "02-17",
    sku: "MP-0217-50",
    name: "02:17",
    claim: "Hay noches que se quedan.",
    character: "Oscuro, íntimo, nocturno y magnético.",
    family: "oriental-especiado",
    familyLabel: "Oriental especiado",
    notes: {
      salida: ["Pimienta negra", "Ron oscuro"],
      corazon: ["Iris", "Cuero suave"],
      fondo: ["Ámbar", "Incienso", "Almizcle"],
    },
    descriptors: ["especiado", "cuero", "ahumado", "intenso"],
    intensity: 4,
    longevity: "8–10 horas en piel",
    moment: ["noche"],
    presence: "expansiva",
    personality: "La que no apaga la luz hasta tarde.",
    descriptionShort:
      "Un perfume para las horas que ya no tienen prisa. Pimienta y ron oscuro al abrir; iris y cuero por dentro; ámbar e incienso que se quedan.",
    story:
      "02:17 nace de esa hora exacta en la que una noche decide no terminar. No es un perfume para salir: es para quedarse. La pimienta negra y el ron oscuro abren con calor inmediato; el iris y el cuero suave entran cuando la conversación ya bajó la voz; el ámbar, el incienso y el almizcle se quedan en la ropa, en la almohada, en la piel de quien se queda cerca.",
    feelsLike:
      "Como la última copa de una noche que no quiere terminar, con la luz baja y la conversación lenta.",
    wearWhen:
      "En una cita nocturna, una cena larga o cualquier noche que sospechas que se te va a quedar.",
    trailLeaves:
      "Un rastro cálido y especiado que se nota al acercarse, nunca desde la puerta.",
    ingredients:
      "Alcohol desnaturalizado, agua, perfume (fragrance), limoneno, linalol, alfa-isometil ionona, cumarina, geraniol, citral. Contiene alérgenos declarados según normativa UE. Fórmula conceptual — proyecto de demostración.",
    price: 145,
    currency: "EUR",
    size: "50 ml · 1.7 fl.oz.",
    concentration: "Extrait de Parfum",
    images: {
      hero: "/products/02-17/hero-portrait.png",
      heroAlt:
        "Frasco de MALA PIEL 02:17 sobre una mesa de madera oscura, con una copa de vino al fondo y luz cálida de vela.",
      gallery: [],
    },
    stock: 18,
    seo: {
      title: "02:17 — Extrait de Parfum | MALA PIEL",
      description:
        "02:17, de MALA PIEL: pimienta negra y ron oscuro, iris y cuero, ámbar e incienso. Perfumería nicho unisex. Hay noches que se quedan.",
    },
  },
  {
    slug: "polvora",
    sku: "MP-PLV-50",
    name: "PÓLVORA",
    claim: "No pide permiso.",
    character: "Seco, directo, mineral y provocador.",
    family: "amaderado-seco",
    familyLabel: "Amaderado seco",
    notes: {
      salida: ["Bergamota amarga", "Pimienta"],
      corazon: ["Acorde metálico", "Pólvora fría"],
      fondo: ["Vetiver", "Madera quemada", "Cuero"],
    },
    descriptors: ["ahumado", "amaderado", "mineral", "intenso"],
    intensity: 5,
    longevity: "10–12 horas en piel",
    moment: ["noche", "ocasion"],
    presence: "expansiva",
    personality: "La que entra sin avisar.",
    descriptionShort:
      "Seco y directo desde el primer segundo. Bergamota amarga y pimienta, un acorde metálico y frío, vetiver y madera quemada al fondo.",
    story:
      "PÓLVORA no se presenta: aparece. Es el perfume de quien entra en una sala sin necesitar que nadie lo anuncie. La bergamota amarga y la pimienta cortan al abrir; el acorde metálico y la pólvora fría marcan el corazón; el vetiver, la madera quemada y el cuero se quedan como una decisión tomada.",
    feelsLike:
      "Como el segundo antes de que pase algo: seco, tenso, sin pedir permiso.",
    wearWhen:
      "Cuando necesitas entrar en una sala y que se note sin decir una palabra.",
    trailLeaves: "Estela ahumada y mineral que llega un paso antes que tú.",
    ingredients:
      "Alcohol desnaturalizado, agua, perfume (fragrance), limoneno, linalol, cumarina, eugenol, citral. Contiene alérgenos declarados según normativa UE. Fórmula conceptual — proyecto de demostración.",
    price: 145,
    currency: "EUR",
    size: "50 ml · 1.7 fl.oz.",
    concentration: "Extrait de Parfum",
    images: {
      hero: "/products/polvora/hero-portrait.png",
      heroAlt:
        "Frasco de MALA PIEL PÓLVORA sobre superficie oscura y agrietada, con un haz de luz diagonal y restos minerales dispersos.",
      gallery: [],
    },
    stock: 6,
    seo: {
      title: "PÓLVORA — Extrait de Parfum | MALA PIEL",
      description:
        "PÓLVORA, de MALA PIEL: bergamota amarga, acorde metálico, vetiver y madera quemada. Perfumería nicho unisex. No pide permiso.",
    },
  },
  {
    slug: "ultima-copa",
    sku: "MP-ULC-50",
    name: "ÚLTIMA COPA",
    claim: "Quédate una más.",
    character: "Cálido, licoroso, elegante y envolvente.",
    family: "ambarado-calido",
    familyLabel: "Ambarado cálido",
    notes: {
      salida: ["Coñac", "Naranja amarga", "Canela"],
      corazon: ["Tabaco rubio", "Cacao", "Madera de roble"],
      fondo: ["Vainilla oscura", "Benjuí", "Ámbar"],
    },
    descriptors: ["dulce", "amaderado", "especiado"],
    intensity: 4,
    longevity: "8–10 horas en piel",
    moment: ["tarde-noche"],
    presence: "cerca",
    personality: "La que convence de quedarse un rato más.",
    descriptionShort:
      "Cálido y envolvente, con ese punto de licor, madera y vainilla oscura que acompaña una conversación que no quiere acabar.",
    story:
      "ÚLTIMA COPA es la fragancia protagonista de MALA PIEL: 56 fotogramas de un frasco sobre agua negra cuentan su historia en la home. Coñac, naranja amarga y canela al abrir; tabaco rubio, cacao y roble en el corazón; vainilla oscura, benjuí y ámbar al fondo. Un perfume que no se anuncia desde la puerta, sino que se descubre cerca, como una copa que se comparte.",
    feelsLike:
      "Como el calor de un buen licor compartido con alguien que no tiene prisa por irse.",
    wearWhen:
      "Tardes largas, cenas de sobremesa, la copa que se alarga más de lo previsto.",
    trailLeaves:
      "Cercana y envolvente: se nota a la distancia de una conversación, no de una habitación.",
    ingredients:
      "Alcohol desnaturalizado, agua, perfume (fragrance), limoneno, linalol, cumarina, benzil benzoato, vainillina. Contiene alérgenos declarados según normativa UE. Fórmula conceptual — proyecto de demostración.",
    price: 145,
    currency: "EUR",
    size: "50 ml · 1.7 fl.oz.",
    concentration: "Extrait de Parfum",
    images: {
      hero: "/products/ultima-copa/hero-portrait.png",
      heroAlt:
        "Frasco de MALA PIEL ÚLTIMA COPA junto a un vaso de licor con hielo, sobre madera oscura y luz ámbar de bar.",
      gallery: [],
    },
    stock: 24,
    seo: {
      title: "ÚLTIMA COPA — Extrait de Parfum | MALA PIEL",
      description:
        "ÚLTIMA COPA, de MALA PIEL: coñac, tabaco rubio, cacao y vainilla oscura. Perfumería nicho unisex. Quédate una más.",
    },
  },
  {
    slug: "piel-mojada",
    sku: "MP-PLM-50",
    name: "PIEL MOJADA",
    claim: "Lo más cerca posible.",
    character: "Limpio, mineral, íntimo y sensual.",
    family: "acuatico-limpio",
    familyLabel: "Acuático limpio",
    notes: {
      salida: ["Lluvia fría", "Bergamota"],
      corazon: ["Sal marina", "Iris", "Piel limpia"],
      fondo: ["Almizcle blanco", "Ambroxan", "Cedro húmedo"],
    },
    descriptors: ["fresco", "mineral"],
    intensity: 3,
    longevity: "6–8 horas en piel",
    moment: ["diario"],
    presence: "cerca",
    personality: "La que se lleva todos los días sin pensarlo.",
    descriptionShort:
      "Limpio y mineral, casi imperceptible hasta que alguien se acerca de verdad. Lluvia fría, sal marina, almizcle blanco.",
    story:
      "PIEL MOJADA es el perfume de la cercanía diaria, sin ocasión que lo justifique. Abre con lluvia fría y bergamota; el corazón trae sal marina, iris y una idea de piel limpia; el fondo se disuelve en almizcle blanco, ambroxan y cedro húmedo. No busca notarse desde lejos — busca ser lo más cerca posible.",
    feelsLike: "Como piel limpia después de la lluvia, sin nada de más.",
    wearWhen: "Cada día, en la piel, sin ocasión especial que lo justifique.",
    trailLeaves: "Casi imperceptible hasta que alguien se acerca de verdad.",
    ingredients:
      "Alcohol desnaturalizado, agua, perfume (fragrance), linalol, limoneno, hexil cinamal. Contiene alérgenos declarados según normativa UE. Fórmula conceptual — proyecto de demostración.",
    price: 145,
    currency: "EUR",
    size: "50 ml · 1.7 fl.oz.",
    concentration: "Extrait de Parfum",
    images: {
      hero: "/products/piel-mojada/hero-portrait.png",
      heroAlt:
        "Frasco de MALA PIEL PIEL MOJADA sobre mármol húmedo con gotas de agua, luz fría y superficies estriadas al fondo.",
      gallery: [],
    },
    stock: 31,
    seo: {
      title: "PIEL MOJADA — Extrait de Parfum | MALA PIEL",
      description:
        "PIEL MOJADA, de MALA PIEL: lluvia fría, sal marina, almizcle blanco y cedro húmedo. Perfumería nicho unisex. Lo más cerca posible.",
    },
  },
  {
    slug: "no-me-olvides",
    sku: "MP-NMO-50",
    name: "NO ME OLVIDES",
    claim: "Aunque ya no estés.",
    character: "Floral oscuro, melancólico y persistente.",
    family: "floral-oscuro",
    familyLabel: "Floral oscuro",
    notes: {
      salida: ["Hojas verdes", "Pimienta rosa"],
      corazon: ["Violeta", "Rosa negra", "Heliotropo"],
      fondo: ["Pachulí", "Incienso", "Almizcle"],
    },
    descriptors: ["floral", "melancolico", "especiado"],
    intensity: 4,
    longevity: "8–10 horas en piel",
    moment: ["tarde-noche"],
    presence: "equilibrada",
    personality: "La que se queda después de la despedida.",
    descriptionShort:
      "Floral oscuro y melancólico: hojas verdes y pimienta rosa, violeta y rosa negra, pachulí e incienso que persisten más de lo esperado.",
    story:
      "NO ME OLVIDES es el perfume de lo que queda cuando alguien ya se ha ido. Hojas verdes y pimienta rosa se abren rápido; violeta, rosa negra y heliotropo forman un corazón floral pero oscuro; pachulí, incienso y almizcle se quedan en la ropa como una habitación que todavía huele a alguien.",
    feelsLike:
      "Como una habitación que todavía huele a alguien que ya se fue.",
    wearWhen:
      "Tardes grises, despedidas, el perfume que dejas en una bufanda prestada.",
    trailLeaves:
      "Floral oscuro que se queda en la memoria más tiempo del que estuvo en la piel.",
    ingredients:
      "Alcohol desnaturalizado, agua, perfume (fragrance), linalol, geraniol, alfa-isometil ionona, eugenol, citronelol. Contiene alérgenos declarados según normativa UE. Fórmula conceptual — proyecto de demostración.",
    price: 145,
    currency: "EUR",
    size: "50 ml · 1.7 fl.oz.",
    concentration: "Extrait de Parfum",
    images: {
      hero: "/products/no-me-olvides/hero-portrait.png",
      heroAlt:
        "Frasco de MALA PIEL NO ME OLVIDES sobre una bandeja de espejo con pétalos oscuros, luz cálida lateral sobre pared de piedra.",
      gallery: [],
    },
    stock: 0,
    seo: {
      title: "NO ME OLVIDES — Extrait de Parfum | MALA PIEL",
      description:
        "NO ME OLVIDES, de MALA PIEL: violeta, rosa negra, heliotropo y pachulí. Perfumería nicho unisex. Aunque ya no estés.",
    },
  },
];

export const products: Product[] = rawProducts.map((product) =>
  productSchema.parse(product),
);

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProduct(slug: string): Product {
  const others = products.filter((product) => product.slug !== slug);
  const inStock = others.filter((product) => product.stock > 0);
  const pool = inStock.length > 0 ? inStock : others;
  const index =
    products.findIndex((product) => product.slug === slug) % pool.length;
  return pool[index] ?? pool[0];
}
