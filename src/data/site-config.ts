/**
 * Conceptual commerce config, centralized so prices/thresholds can change
 * without touching components. This is a fictional brand — see README for
 * what's demo-only vs. what a real launch would need.
 */
export const siteConfig = {
  name: "MALA PIEL",
  legalName: "MALA PIEL — Proyecto conceptual",
  tagline: "Perfumería de autor",
  claim: "SE QUEDA.",
  description:
    "MALA PIEL es una perfumería nicho unisex conceptual. Cinco fragancias, cinco formas de quedarse en la piel.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  studio: {
    name: "Takumi Studio",
    url: "https://takumistudio.es",
  },
  locale: "es-ES",
  currency: "EUR" as const,
  freeShippingThreshold: 120,
  shippingCost: 6.9,
  isConceptual: true,
} as const;

export const advisorConfig = {
  name: "LA HUELLA",
  maxQuestions: 6,
} as const;
