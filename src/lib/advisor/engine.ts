import { products } from "@/data/products";
import type { Product } from "@/types/product";
import type { AdvisorAnswers, AdvisorResult } from "@/types/advisor";

/**
 * Deterministic, transparent scoring — no randomness, no API. Every weight
 * below is a plain number so the ranking is easy to reason about and to
 * unit test. This is the engine used whenever `ADVISOR_PROVIDER=local`
 * (the default) and the automatic fallback whenever the AI mode is
 * unavailable or misbehaves.
 */
const WEIGHTS = {
  familyMatch: 40,
  occasionMatch: 18,
  presenceMatch: 15,
  presenceNeutral: 5,
  strongOccasionIntensityBonus: 8,
  avoidPenalty: 45,
  freeTextKeywordBonus: 6,
  freeTextKeywordCap: 18,
  vibeHintBonus: 12,
};

const VIBE_HINT_FAMILY: Record<
  NonNullable<AdvisorAnswers["vibeHint"]>,
  Product["family"] | undefined
> = {
  cerca: "acuatico-limpio",
  intensa: "amaderado-seco",
  misteriosa: "oriental-especiado",
  elegante: "ambarado-calido",
  inolvidable: "floral-oscuro",
  ninguno: undefined,
};

function flattenSearchableText(product: Product): string {
  return [
    product.name,
    product.character,
    product.familyLabel,
    product.personality,
    ...product.notes.salida,
    ...product.notes.corazon,
    ...product.notes.fondo,
    ...product.descriptors,
  ]
    .join(" ")
    .toLowerCase();
}

function scoreProduct(product: Product, answers: AdvisorAnswers): {
  score: number;
  reasons: string[];
} {
  let score = 10; // baseline so every product is comparable, never zero/negative-locked
  const reasons: string[] = [];

  if (answers.family) {
    if (product.family === answers.family) {
      score += WEIGHTS.familyMatch;
      reasons.push(`Tiene ese carácter ${product.familyLabel.toLowerCase()} que buscas.`);
    }
  }

  if (answers.occasion) {
    if (product.moment.includes(answers.occasion)) {
      score += WEIGHTS.occasionMatch;
      reasons.push("Encaja con el momento que me has descrito.");
    }
    if (answers.occasion === "ocasion" && product.intensity >= 4) {
      score += WEIGHTS.strongOccasionIntensityBonus;
    }
  }

  if (answers.presence) {
    if (answers.presence === "equilibrada") {
      score += WEIGHTS.presenceNeutral;
    } else if (product.presence === answers.presence) {
      score += WEIGHTS.presenceMatch;
      reasons.push(
        answers.presence === "cerca"
          ? "Se descubre de cerca, no se anuncia desde la puerta."
          : "Deja una estela que llega antes que tú.",
      );
    }
  }

  if (answers.avoid && answers.avoid !== "ninguno") {
    if (product.descriptors.includes(answers.avoid)) {
      score -= WEIGHTS.avoidPenalty;
    }
  }

  if (answers.vibeHint) {
    const preferredFamily = VIBE_HINT_FAMILY[answers.vibeHint];
    if (preferredFamily && product.family === preferredFamily) {
      score += WEIGHTS.vibeHintBonus;
    }
  }

  if (answers.freeText && answers.freeText.trim().length > 0) {
    const haystack = flattenSearchableText(product);
    const words = answers.freeText
      .toLowerCase()
      .replace(/[^a-zàáâäèéêëìíîïòóôöùúûüñ0-9\s]/gi, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3);

    let bonus = 0;
    for (const word of words) {
      if (haystack.includes(word)) bonus += WEIGHTS.freeTextKeywordBonus;
    }
    score += Math.min(bonus, WEIGHTS.freeTextKeywordCap);
    if (bonus > 0) {
      reasons.push("Algo de lo que me has contado encaja con esta fragancia.");
    }
  }

  return { score, reasons };
}

function toAffinity(score: number, maxPossible: number): number {
  const clamped = Math.max(0, Math.min(score, maxPossible));
  return Math.round((clamped / maxPossible) * 100);
}

const MAX_POSSIBLE_SCORE =
  10 +
  WEIGHTS.familyMatch +
  WEIGHTS.occasionMatch +
  WEIGHTS.strongOccasionIntensityBonus +
  WEIGHTS.presenceMatch +
  WEIGHTS.vibeHintBonus +
  WEIGHTS.freeTextKeywordCap;

export interface RankedProduct {
  product: Product;
  score: number;
  affinity: number;
  reasons: string[];
}

export function rankProducts(answers: AdvisorAnswers): RankedProduct[] {
  return products
    .map((product) => {
      const { score, reasons } = scoreProduct(product, answers);
      return { product, score, affinity: toAffinity(score, MAX_POSSIBLE_SCORE), reasons };
    })
    .sort((a, b) => b.score - a.score);
}

function buildMessage(primary: RankedProduct, answers: AdvisorAnswers): string {
  const lead = answers.family
    ? `Te quedas con ${primary.product.name}.`
    : `Con lo que me cuentas, te propongo ${primary.product.name}.`;
  return `${lead} ${primary.product.feelsLike} ${primary.product.wearWhen}`;
}

/**
 * Runs the full deterministic pipeline: rank every product, pick the best
 * in-stock option as primary, pick a distinct runner-up as secondary (may
 * be out of stock — the UI is responsible for showing that honestly).
 */
export function localRecommend(answers: AdvisorAnswers): AdvisorResult {
  const ranked = rankProducts(answers);
  const inStock = ranked.filter((r) => r.product.stock > 0);
  const primary = inStock[0] ?? ranked[0];
  const secondary = ranked.find((r) => r.product.slug !== primary.product.slug);

  const reasons = primary.reasons.length > 0
    ? primary.reasons.slice(0, 3)
    : ["Es la fragancia de la colección que mejor combina con lo que me has contado."];

  return {
    message: buildMessage(primary, answers),
    primarySlug: primary.product.slug,
    secondarySlug: secondary?.product.slug,
    reasons,
    occasion: answers.occasion,
    presence: answers.presence,
    suggestedAction: "ver-perfume",
    primaryAffinity: primary.affinity,
    secondaryAffinity: secondary?.affinity,
    source: "local",
  };
}
