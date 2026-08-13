"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        setStatus("success");
        setMessage("Gracias. Te avisaremos cuando algo merezca volver.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Algo no ha funcionado.");
      }
    } catch {
      setStatus("error");
      setMessage("No hemos podido conectar. Inténtalo de nuevo.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm w-full">
      <label htmlFor="newsletter-email" className="font-label text-[0.65rem] text-[var(--color-plata)]">
        Tu email
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          className="flex-1 min-w-0 rounded-[var(--radius-md)] border border-[var(--color-hueso)]/25 bg-transparent px-4 py-3 text-sm text-[var(--color-hueso)] placeholder:text-[var(--color-plata)]/60"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="font-label text-xs shrink-0 rounded-[var(--radius-md)] bg-[var(--color-hueso)] text-[var(--color-carbon)] px-5 py-3 disabled:opacity-50"
        >
          {status === "loading" ? "Enviando…" : "Suscribirme"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-xs text-[var(--color-plata)] min-h-4">
        {message}
      </p>
      <p className="text-[0.65rem] text-[var(--color-plata)]/70">
        Demo funcional — no se envían emails reales todavía.
      </p>
    </form>
  );
}
