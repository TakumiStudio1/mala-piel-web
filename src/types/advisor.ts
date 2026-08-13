import { z } from "zod";
import { descriptorSchema, momentSchema, olfactoryFamilySchema, presenceSchema } from "@/types/product";

/** Structured signals the conversation collects before scoring. */
export const advisorAnswersSchema = z.object({
  vibeHint: z
    .enum(["cerca", "intensa", "misteriosa", "elegante", "inolvidable", "ninguno"])
    .optional(),
  occasion: momentSchema.optional(),
  family: olfactoryFamilySchema.optional(),
  presence: presenceSchema.optional(),
  avoid: z.union([descriptorSchema, z.literal("ninguno")]).optional(),
  freeText: z.string().max(600).optional(),
});
export type AdvisorAnswers = z.infer<typeof advisorAnswersSchema>;

export const suggestedActionSchema = z.enum(["ver-perfume", "discovery-set"]);

/** Shape both the local engine and the AI mode must return — validated
 * against the catalog before ever reaching the client. */
export const advisorResultSchema = z.object({
  message: z.string(),
  primarySlug: z.string(),
  secondarySlug: z.string().optional(),
  reasons: z.array(z.string()).min(1).max(4),
  occasion: momentSchema.optional(),
  presence: presenceSchema.optional(),
  suggestedAction: suggestedActionSchema,
  primaryAffinity: z.number().min(0).max(100),
  secondaryAffinity: z.number().min(0).max(100).optional(),
  source: z.enum(["local", "ai"]),
});
export type AdvisorResult = z.infer<typeof advisorResultSchema>;

export interface AdvisorProvider {
  recommend(answers: AdvisorAnswers): Promise<AdvisorResult>;
}
