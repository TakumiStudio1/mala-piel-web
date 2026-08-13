"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ConsentState {
  /** null = not decided yet (banner should show) */
  analytics: boolean | null;
  accept: () => void;
  decline: () => void;
}

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      analytics: null,
      accept: () => set({ analytics: true }),
      decline: () => set({ analytics: false }),
    }),
    { name: "mala-piel-consent" },
  ),
);
