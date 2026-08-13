import { z } from "zod";

/**
 * Single source of truth for the MALA PIEL catalog shape. Every page,
 * the cart, and the advisor read through these types — swap the data in
 * `src/data/products.ts` for a CMS/Shopify feed later without touching
 * components, as long as it validates against this schema.
 */

export const olfactoryFamilySchema = z.enum([
  "oriental-especiado",
  "amaderado-seco",
  "ambarado-calido",
  "acuatico-limpio",
  "floral-oscuro",
]);
export type OlfactoryFamily = z.infer<typeof olfactoryFamilySchema>;

export const momentSchema = z.enum(["noche", "diario", "tarde-noche", "ocasion"]);
export type Moment = z.infer<typeof momentSchema>;

export const presenceSchema = z.enum(["cerca", "equilibrada", "expansiva"]);
export type Presence = z.infer<typeof presenceSchema>;

/** Sensory descriptors used by the advisor to honor "evita esto" answers. */
export const descriptorSchema = z.enum([
  "dulce",
  "ahumado",
  "floral",
  "intenso",
  "fresco",
  "amaderado",
  "especiado",
  "cuero",
  "mineral",
  "melancolico",
]);
export type Descriptor = z.infer<typeof descriptorSchema>;

export const noteStagesSchema = z.object({
  salida: z.array(z.string()).min(1),
  corazon: z.array(z.string()).min(1),
  fondo: z.array(z.string()).min(1),
});
export type NoteStages = z.infer<typeof noteStagesSchema>;

export const productImagesSchema = z.object({
  /** Portrait campaign shot — used as the primary PDP + card image. */
  hero: z.string(),
  heroAlt: z.string(),
  /** Optional secondary images for the PDP gallery. */
  gallery: z
    .array(z.object({ src: z.string(), alt: z.string() }))
    .default([]),
});
export type ProductImages = z.infer<typeof productImagesSchema>;

export const productSchema = z.object({
  slug: z.string(),
  sku: z.string(),
  name: z.string(),
  claim: z.string(),
  character: z.string(),
  family: olfactoryFamilySchema,
  familyLabel: z.string(),
  notes: noteStagesSchema,
  descriptors: z.array(descriptorSchema),
  intensity: z.number().min(1).max(5),
  longevity: z.string(),
  moment: z.array(momentSchema).min(1),
  presence: presenceSchema,
  personality: z.string(),
  descriptionShort: z.string(),
  story: z.string(),
  feelsLike: z.string(),
  wearWhen: z.string(),
  trailLeaves: z.string(),
  ingredients: z.string(),
  price: z.number().positive(),
  currency: z.literal("EUR"),
  size: z.string(),
  concentration: z.string(),
  images: productImagesSchema,
  stock: z.number().int().min(0),
  seo: z.object({ title: z.string(), description: z.string() }),
});
export type Product = z.infer<typeof productSchema>;

export const discoverySetSchema = z.object({
  slug: z.literal("discovery-set"),
  sku: z.string(),
  name: z.string(),
  claim: z.string(),
  descriptionShort: z.string(),
  story: z.string(),
  contents: z.array(z.string()),
  price: z.number().positive(),
  currency: z.literal("EUR"),
  size: z.string(),
  images: productImagesSchema,
  stock: z.number().int().min(0),
  redemptionCode: z.string(),
  redemptionValue: z.number().positive(),
  seo: z.object({ title: z.string(), description: z.string() }),
});
export type DiscoverySet = z.infer<typeof discoverySetSchema>;
