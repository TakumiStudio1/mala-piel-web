"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { cn } from "@/lib/cn";

const SESSION_KEY = "mala-piel-intro-seen";

export function IntroReveal() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = sessionStorage.getItem(SESSION_KEY);
    if (reduceMotion || alreadySeen) return;

    sessionStorage.setItem(SESSION_KEY, "1");
    // sessionStorage/matchMedia are only readable client-side, so this can't
    // be a lazy useState initializer — the effect is the earliest safe point.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true);
    document.body.style.overflow = "hidden";

    const leaveTimer = setTimeout(() => setLeaving(true), 900);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 1200);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  function skip() {
    setLeaving(true);
    setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 300);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="MALA PIEL"
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-carbon)] transition-opacity duration-300 ease-[var(--ease-scar)]",
        leaving ? "opacity-0 pointer-events-none" : "opacity-100",
      )}
    >
      <Wordmark
        aria-hidden="true"
        className="text-3xl sm:text-5xl text-[var(--color-hueso)] animate-fade-up"
      />
      <button
        type="button"
        onClick={skip}
        autoFocus
        className="absolute bottom-8 right-8 font-label text-[0.65rem] text-[var(--color-plata)] underline underline-offset-4"
      >
        Saltar introducción
      </button>
    </div>
  );
}
