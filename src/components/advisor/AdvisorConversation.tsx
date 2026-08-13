"use client";

import { useEffect, useId, useRef, useState } from "react";
import { STEPS, matchOption, type ChoiceOption } from "@/lib/advisor/conversation";
import type { AdvisorAnswers, AdvisorResult } from "@/types/advisor";
import { RecommendationCard } from "@/components/advisor/RecommendationCard";
import { Monogram } from "@/components/brand/Monogram";
import { trackEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/cn";

interface TranscriptMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

type Status = "chatting" | "loading" | "result" | "error";

function initialTranscript(): TranscriptMessage[] {
  return [{ id: "intro-0", role: "assistant", text: STEPS[0].prompt }];
}

export function AdvisorConversation({
  onClose,
  variant,
}: {
  onClose?: () => void;
  variant: "panel" | "page";
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<AdvisorAnswers>({});
  const [transcript, setTranscript] = useState<TranscriptMessage[]>(initialTranscript);
  const [inputValue, setInputValue] = useState("");
  const [status, setStatus] = useState<Status>("chatting");
  const [result, setResult] = useState<AdvisorResult | null>(null);
  const [comparing, setComparing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("advisor_start");
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [transcript, status]);

  useEffect(() => {
    if (result) trackEvent("advisor_recommendation_view", { slug: result.primarySlug });
  }, [result]);

  const currentStep = STEPS[stepIndex];

  function appendMessage(role: TranscriptMessage["role"], text: string) {
    setTranscript((prev) => [...prev, { id: `${role}-${prev.length}`, role, text }]);
  }

  function advance(nextAnswers: AdvisorAnswers) {
    const nextIndex = stepIndex + 1;
    if (nextIndex < STEPS.length) {
      setStepIndex(nextIndex);
      appendMessage("assistant", STEPS[nextIndex].prompt);
    } else {
      void runRecommendation(nextAnswers);
    }
  }

  function handleOption(option: ChoiceOption) {
    appendMessage("user", option.label);
    const field = currentStep.field;
    const nextAnswers: AdvisorAnswers =
      field && option.value !== "skip" ? { ...answers, [field]: option.value } : answers;
    setAnswers(nextAnswers);
    advance(nextAnswers);
  }

  function handleFreeTextSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    setInputValue("");
    appendMessage("user", text);

    const matched = matchOption(currentStep, text);
    let nextAnswers = answers;
    if (matched && currentStep.field) {
      nextAnswers = { ...answers, [currentStep.field]: matched.value };
    }
    const priorFreeText = answers.freeText ?? "";
    nextAnswers = {
      ...nextAnswers,
      freeText: (priorFreeText ? `${priorFreeText} ${text}` : text).slice(0, 600),
    };
    setAnswers(nextAnswers);
    advance(nextAnswers);
  }

  function handleUnsure() {
    void runRecommendation(answers, true);
  }

  async function runRecommendation(finalAnswers: AdvisorAnswers, preferDiscoverySet = false) {
    setStatus("loading");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalAnswers),
      });
      const data = (await res.json()) as { ok: boolean; result?: AdvisorResult; error?: string };
      if (!data.ok || !data.result) throw new Error(data.error ?? "unknown");
      const finalResult = preferDiscoverySet
        ? { ...data.result, suggestedAction: "discovery-set" as const }
        : data.result;
      setResult(finalResult);
      setStatus("result");
    } catch {
      setStatus("error");
      setErrorMessage(
        "No he podido calcular tu recomendación ahora mismo. Puedes intentarlo de nuevo o explorar la colección.",
      );
    }
  }

  function reset() {
    setStepIndex(0);
    setAnswers({});
    setTranscript(initialTranscript());
    setInputValue("");
    setStatus("chatting");
    setResult(null);
    setComparing(false);
    setErrorMessage(null);
  }

  return (
    <div className={cn("flex h-full flex-col", variant === "page" && "mx-auto w-full max-w-2xl")}>
      <div className="flex items-center justify-between px-6 h-[var(--header-h)] border-b border-[var(--color-carbon-line)] shrink-0">
        <div className="flex items-center gap-2.5">
          <Monogram className="text-xl" />
          <div>
            <p className="font-label text-xs leading-none">LA HUELLA</p>
            <p className="text-[0.65rem] text-[var(--color-plata)] mt-1">Asesor olfativo</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={reset}
            className="font-label text-[0.65rem] text-[var(--color-plata)] hover:text-[var(--color-hueso)] px-2 py-2"
          >
            Reiniciar
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar asesor"
              className="p-2 rounded-[var(--radius-md)] hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
        {transcript.map((message) => (
          <div
            key={message.id}
            className={cn(
              "max-w-[85%] rounded-[var(--radius-md)] px-4 py-3 text-sm leading-relaxed",
              message.role === "assistant"
                ? "self-start bg-[var(--color-carbon-soft)]"
                : "self-end bg-[var(--color-hueso)] text-[var(--color-carbon)]",
            )}
          >
            {message.text}
          </div>
        ))}

        {status === "chatting" && currentStep.options && (
          <div className="flex flex-wrap gap-2 mt-1" role="group" aria-label="Respuestas rápidas">
            {currentStep.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleOption(option)}
                className="font-label text-[0.68rem] rounded-[var(--radius-md)] border border-[var(--color-hueso)]/25 px-3.5 py-2 hover:border-[var(--color-hueso)] hover:bg-white/5 transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {status === "loading" && (
          <div className="self-start flex items-center gap-2 text-xs text-[var(--color-plata)] px-1" role="status">
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse [animation-delay:300ms]" />
            <span>LA HUELLA está pensando</span>
          </div>
        )}

        {status === "error" && errorMessage && (
          <div role="alert" className="text-sm text-[var(--color-plata)] flex flex-col gap-3">
            <p>{errorMessage}</p>
            <button
              type="button"
              onClick={() => void runRecommendation(answers)}
              className="font-label text-xs underline underline-offset-4 self-start"
            >
              Reintentar
            </button>
          </div>
        )}

        {status === "result" && result && (
          <RecommendationCard
            result={result}
            comparing={comparing}
            onCompare={() => setComparing((v) => !v)}
            onClose={onClose}
          />
        )}
      </div>

      {status === "chatting" && (
        <form onSubmit={handleFreeTextSubmit} className="border-t border-[var(--color-carbon-line)] px-4 py-4 shrink-0">
          <div className="flex items-center gap-2">
            <label htmlFor={inputId} className="sr-only">
              Escribe tu respuesta
            </label>
            <input
              id={inputId}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="O escribe con tus palabras…"
              className="flex-1 min-w-0 rounded-[var(--radius-md)] border border-[var(--color-hueso)]/20 bg-transparent px-4 py-3 text-sm placeholder:text-[var(--color-plata)]/60"
            />
            <button
              type="submit"
              className="font-label text-xs rounded-[var(--radius-md)] bg-[var(--color-hueso)] text-[var(--color-carbon)] px-4 py-3 shrink-0"
            >
              Enviar
            </button>
          </div>
          <button
            type="button"
            onClick={handleUnsure}
            className="mt-3 text-xs text-[var(--color-plata)] underline underline-offset-4"
          >
            No estoy segura: probar las cinco
          </button>
        </form>
      )}

      <p className="px-6 pb-4 text-[0.6rem] text-[var(--color-plata)]/70 shrink-0">
        LA HUELLA orienta, no diagnostica. No hace afirmaciones médicas. Ante alergias, revisa
        siempre la lista de ingredientes.
      </p>
    </div>
  );
}
