import "server-only";
import { z } from "zod";
import { products } from "@/data/products";
import { localRecommend, rankProducts } from "@/lib/advisor/engine";
import { momentSchema, presenceSchema } from "@/types/product";
import type { AdvisorAnswers, AdvisorProvider, AdvisorResult } from "@/types/advisor";

const SYSTEM_PROMPT = `Eres LA HUELLA, el asesor olfativo de MALA PIEL, una casa de perfumería nicho unisex. Tu función es ayudar a una persona que puede no saber nada de perfumes a encontrar una fragancia del catálogo de MALA PIEL.

Habla en español de España, de tú, con tono íntimo, elegante, claro y humano. Traduce notas olfativas a sensaciones cotidianas. Evita jerga y clichés comerciales.

Solo puedes recomendar fragancias que existan en el catálogo estructurado que recibes. Nunca inventes productos, notas, precios, promociones, stock ni políticas. Basa la recomendación únicamente en el catálogo y en las respuestas del usuario.

No hagas afirmaciones médicas ni garantices resultados. No deduzcas género, edad, salud o personalidad como hechos. Mantén la conversación centrada en el perfume.

Devuelve exclusivamente un JSON con esta forma exacta:
{"message": string, "primarySlug": string, "secondarySlug": string | null, "reasons": string[] (1 a 3 frases cortas), "suggestedAction": "ver-perfume" | "discovery-set"}`;

const aiResponseSchema = z.object({
  message: z.string().min(1),
  primarySlug: z.string(),
  secondarySlug: z.string().nullable().optional(),
  reasons: z.array(z.string()).min(1).max(4),
  suggestedAction: z.enum(["ver-perfume", "discovery-set"]),
});

export class LocalAdvisorProvider implements AdvisorProvider {
  async recommend(answers: AdvisorAnswers): Promise<AdvisorResult> {
    return localRecommend(answers);
  }
}

/**
 * Optional AI mode. Enabled by setting ADVISOR_PROVIDER=openai and
 * OPENAI_API_KEY in the environment (see .env.example). The API key never
 * leaves the server — this class only runs inside the route handler.
 * The model may only choose among real catalog slugs; any response that
 * fails validation or names an unknown slug is rejected by the caller,
 * which falls back to LocalAdvisorProvider automatically.
 */
export class AiAdvisorProvider implements AdvisorProvider {
  async recommend(answers: AdvisorAnswers): Promise<AdvisorResult> {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error("OPENAI_API_KEY missing");

    const catalog = products.map((p) => ({
      slug: p.slug,
      name: p.name,
      claim: p.claim,
      family: p.familyLabel,
      character: p.character,
      notes: p.notes,
      intensity: p.intensity,
      moment: p.moment,
      presence: p.presence,
      inStock: p.stock > 0,
    }));

    const model = process.env.ADVISOR_AI_MODEL ?? "gpt-4o-mini";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12_000);

    let raw: string;
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model,
          response_format: { type: "json_object" },
          temperature: 0.6,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: JSON.stringify({ catalog, answers }),
            },
          ],
        }),
      });
      if (!res.ok) throw new Error(`OpenAI error ${res.status}`);
      const json = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      raw = json.choices?.[0]?.message?.content ?? "";
    } finally {
      clearTimeout(timeout);
    }

    const parsedJson: unknown = JSON.parse(raw);
    const parsed = aiResponseSchema.parse(parsedJson);

    const validSlugs = new Set(products.map((p) => p.slug));
    if (!validSlugs.has(parsed.primarySlug)) {
      throw new Error(`AI returned unknown primarySlug: ${parsed.primarySlug}`);
    }
    if (parsed.secondarySlug && !validSlugs.has(parsed.secondarySlug)) {
      parsed.secondarySlug = undefined;
    }

    // Affinity is still computed locally so the number stays consistent
    // with the transparent scoring system rather than an LLM guess.
    const ranked = rankProducts(answers);
    const primaryRank = ranked.find((r) => r.product.slug === parsed.primarySlug);
    const secondaryRank = parsed.secondarySlug
      ? ranked.find((r) => r.product.slug === parsed.secondarySlug)
      : undefined;

    return {
      message: parsed.message,
      primarySlug: parsed.primarySlug,
      secondarySlug: parsed.secondarySlug ?? undefined,
      reasons: parsed.reasons,
      occasion: momentSchema.safeParse(answers.occasion).success ? answers.occasion : undefined,
      presence: presenceSchema.safeParse(answers.presence).success ? answers.presence : undefined,
      suggestedAction: parsed.suggestedAction,
      primaryAffinity: primaryRank?.affinity ?? 70,
      secondaryAffinity: secondaryRank?.affinity,
      source: "ai",
    };
  }
}

export function getAdvisorProvider(): AdvisorProvider {
  const mode = process.env.ADVISOR_PROVIDER ?? "local";
  if (mode === "openai" && process.env.OPENAI_API_KEY) {
    return new AiAdvisorProvider();
  }
  return new LocalAdvisorProvider();
}
