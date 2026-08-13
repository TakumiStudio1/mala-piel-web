import { z } from "zod";

const schema = z.object({ email: z.string().trim().email() });

/**
 * Local functional demo endpoint — validates and accepts a subscription
 * but does not persist it anywhere or call a real ESP. To connect a real
 * provider (Mailchimp, Klaviyo, Resend Audiences...), replace the body of
 * the `if (parsed.success)` branch with that provider's API call and add
 * its credentials to `.env.local` (see README).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Introduce un email válido." },
      { status: 400 },
    );
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[newsletter:demo] nueva suscripción", parsed.data.email);
  }

  return Response.json({ ok: true });
}
