import { discoverySetSchema, type DiscoverySet } from "@/types/product";
import { products } from "@/data/products";

const rawDiscoverySet: DiscoverySet = {
  slug: "discovery-set",
  sku: "MP-DISC-5X2",
  name: "Cinco formas de quedarse",
  claim: "Descubre la colección antes de elegir un frasco.",
  descriptionShort:
    "Cinco muestras de 2 ml, una por fragancia. Un estuche para descubrir cuál se queda en tu piel antes de comprometerte con un frasco de 50 ml.",
  story:
    "El Discovery Set reúne las cinco fragancias de MALA PIEL en formato de 2 ml: 02:17, PÓLVORA, ÚLTIMA COPA, PIEL MOJADA y NO ME OLVIDES. Papel de algodón, tela granate, flocado carbón y acero ahumado — el mismo cuidado que el frasco completo, en un ritual pensado para descubrir antes de decidir.",
  contents: products.map((product) => product.slug),
  price: 32,
  currency: "EUR",
  size: "5 × 2 ml · Eau de Parfum",
  images: {
    hero: "/products/discovery-set/ritual.png",
    heroAlt:
      "Estuche MALA PIEL abierto con cinco frascos de muestra de 2 ml, cada uno etiquetado con el nombre de su fragancia, sobre fondo granate oscuro.",
    gallery: [],
  },
  stock: 42,
  redemptionCode: "CINCOFORMAS",
  redemptionValue: 32,
  seo: {
    title: "Discovery Set — Cinco formas de quedarse | MALA PIEL",
    description:
      "El Discovery Set de MALA PIEL: cinco muestras de 2 ml, una por fragancia, por 32 €. Descuenta su precio al comprar después un frasco de 50 ml.",
  },
};

export const discoverySet: DiscoverySet = discoverySetSchema.parse(rawDiscoverySet);
