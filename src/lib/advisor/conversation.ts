import type { AdvisorAnswers } from "@/types/advisor";

export type StepId = "intro" | "occasion" | "family" | "presence" | "avoid" | "freeText";

export interface ChoiceOption {
  label: string;
  value: string;
  keywords: string[];
}

export interface Step {
  id: StepId;
  field?: keyof AdvisorAnswers;
  prompt: string;
  options?: ChoiceOption[];
  allowFreeText: boolean;
  skippable?: boolean;
}

export const STEPS: Step[] = [
  {
    id: "intro",
    field: "vibeHint",
    prompt: "No hace falta que sepas de perfume. Dime cómo quieres que te recuerden.",
    allowFreeText: true,
    options: [
      { label: "Cerca", value: "cerca", keywords: ["cerca", "cercan"] },
      { label: "Intensa", value: "intensa", keywords: ["intens"] },
      { label: "Misteriosa", value: "misteriosa", keywords: ["misterio", "oscur"] },
      { label: "Elegante", value: "elegante", keywords: ["elegant", "sofisticad"] },
      { label: "Imposible de olvidar", value: "inolvidable", keywords: ["olvidar", "inolvidable", "recuerd"] },
      { label: "Prefiero que me preguntes", value: "ninguno", keywords: [] },
    ],
  },
  {
    id: "occasion",
    field: "occasion",
    prompt: "¿Para cuándo lo quieres: cada día, una noche concreta, o cuando quieras dejar huella?",
    allowFreeText: true,
    options: [
      { label: "Cada día", value: "diario", keywords: ["cada día", "diario", "diari"] },
      { label: "Una noche concreta", value: "noche", keywords: ["noche", "nocturn"] },
      { label: "Una tarde o noche especial", value: "tarde-noche", keywords: ["tarde"] },
      { label: "Cuando quiera dejar huella", value: "ocasion", keywords: ["ocasion", "huella", "especial"] },
    ],
  },
  {
    id: "family",
    field: "family",
    prompt:
      "¿Te atrae más algo limpio y cercano, cálido y envolvente, oscuro y misterioso, seco y atrevido o floral y melancólico?",
    allowFreeText: true,
    options: [
      { label: "Limpio y cercano", value: "acuatico-limpio", keywords: ["limpio", "cercan", "fresc"] },
      { label: "Cálido y envolvente", value: "ambarado-calido", keywords: ["calid", "envolvente", "dulce"] },
      { label: "Oscuro y misterioso", value: "oriental-especiado", keywords: ["oscur", "misterio", "especiad"] },
      { label: "Seco y atrevido", value: "amaderado-seco", keywords: ["seco", "atrevid", "amaderad"] },
      { label: "Floral y melancólico", value: "floral-oscuro", keywords: ["floral", "melancol"] },
    ],
  },
  {
    id: "presence",
    field: "presence",
    prompt: "¿Quieres que se descubra al acercarse o que llegue antes que tú?",
    allowFreeText: true,
    options: [
      { label: "Que se descubra al acercarse", value: "cerca", keywords: ["acerca", "cerca", "sutil"] },
      { label: "Que llegue antes que yo", value: "expansiva", keywords: ["antes", "llegue", "se note", "fuerte"] },
      { label: "No tengo preferencia", value: "equilibrada", keywords: [] },
    ],
  },
  {
    id: "avoid",
    field: "avoid",
    prompt: "¿Hay algo que sueles evitar: dulce, ahumado, floral, intenso o fresco?",
    allowFreeText: true,
    options: [
      { label: "Dulce", value: "dulce", keywords: ["dulce"] },
      { label: "Ahumado", value: "ahumado", keywords: ["ahumad", "humo"] },
      { label: "Floral", value: "floral", keywords: ["floral"] },
      { label: "Intenso", value: "intenso", keywords: ["intens", "fuerte"] },
      { label: "Fresco", value: "fresco", keywords: ["fresc"] },
      { label: "Nada en particular", value: "ninguno", keywords: ["nada", "ningun"] },
    ],
  },
  {
    id: "freeText",
    prompt: "Si quieres, descríbeme un recuerdo, una hora o un lugar al que debería oler. Si no, seguimos.",
    allowFreeText: true,
    skippable: true,
    options: [{ label: "Prefiero que recomiendes ya", value: "skip", keywords: [] }],
  },
];

export function matchOption(step: Step, text: string): ChoiceOption | undefined {
  const normalized = text.toLowerCase();
  return step.options?.find((option) =>
    option.keywords.some((keyword) => normalized.includes(keyword)),
  );
}
