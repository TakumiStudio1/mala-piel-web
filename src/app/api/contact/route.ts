import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  message: z.string().trim().min(10).max(2000),
});

/**
 * Local functional demo endpoint — validates and accepts a message but does
 * not send an email or persist it. To connect a real inbox, call an email
 * provider (Resend, Postmark...) from the body of this handler and add its
 * credentials to `.env.local` (see README).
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
      { ok: false, error: "Revisa los campos: nombre, email y un mensaje de al menos 10 caracteres." },
      { status: 400 },
    );
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact:demo] nuevo mensaje", parsed.data);
  }

  return Response.json({ ok: true });
}
