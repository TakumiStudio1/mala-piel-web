import { advisorAnswersSchema, advisorResultSchema } from "@/types/advisor";
import { AiAdvisorProvider, LocalAdvisorProvider, getAdvisorProvider } from "@/lib/advisor/provider";

/**
 * Single entry point the client talks to, regardless of ADVISOR_PROVIDER.
 * If AI mode is configured but fails for any reason (missing key, network,
 * malformed response, hallucinated slug), we fall back to the local
 * deterministic engine and still return 200 — the UI never shows a raw
 * technical error for this.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  const parsedAnswers = advisorAnswersSchema.safeParse(body);
  if (!parsedAnswers.success) {
    return Response.json({ ok: false, error: "Respuestas inválidas." }, { status: 400 });
  }

  const provider = getAdvisorProvider();
  try {
    const result = await provider.recommend(parsedAnswers.data);
    return Response.json({ ok: true, result: advisorResultSchema.parse(result) });
  } catch {
    if (provider instanceof AiAdvisorProvider) {
      try {
        const fallback = await new LocalAdvisorProvider().recommend(parsedAnswers.data);
        return Response.json({ ok: true, result: advisorResultSchema.parse(fallback) });
      } catch {
        // fall through to generic error below
      }
    }
    return Response.json(
      { ok: false, error: "No hemos podido calcular una recomendación." },
      { status: 500 },
    );
  }
}
