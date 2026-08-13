"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        setStatus("success");
        setMessage("Gracias. Hemos recibido tu mensaje (demostración — no se ha enviado ningún email real).");
        setValues({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setMessage(data.error ?? "Algo no ha funcionado.");
      }
    } catch {
      setStatus("error");
      setMessage("No hemos podido enviar el mensaje. Inténtalo de nuevo.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-granate)]/30 p-6">
        <p className="font-display text-xl mb-2">Mensaje enviado.</p>
        <p className="text-[var(--ink-muted)]">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-md">
      <div>
        <label htmlFor="contact-name" className="font-label text-[0.65rem] block mb-1.5">
          Nombre
        </label>
        <input
          id="contact-name"
          required
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-carbon)]/20 bg-transparent px-3.5 py-2.5 text-sm"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="font-label text-[0.65rem] block mb-1.5">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-carbon)]/20 bg-transparent px-3.5 py-2.5 text-sm"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="font-label text-[0.65rem] block mb-1.5">
          Mensaje
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          rows={5}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-carbon)]/20 bg-transparent px-3.5 py-2.5 text-sm resize-y"
        />
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-[var(--color-granate)]">
          {message}
        </p>
      )}
      <Button type="submit" variant="primary" disabled={status === "loading"} fullWidth>
        {status === "loading" ? "Enviando…" : "Enviar mensaje"}
      </Button>
      <p className="text-xs text-[var(--ink-muted)]">
        Demo funcional — no se envían emails reales todavía.
      </p>
    </form>
  );
}
