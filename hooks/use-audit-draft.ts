"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuditFormValues } from "@/lib/validation";

type AuditDraftStore = {
  draft: Partial<AuditFormValues>;
  setDraft: (draft: Partial<AuditFormValues>) => void;
  clearDraft: () => void;
};

export const useAuditDraft = create<AuditDraftStore>()(
  persist(
    (set) => ({
      draft: {},
      setDraft: (draft) => set({ draft }),
      clearDraft: () => set({ draft: {} })
    }),
    {
      name: "spendlens-audit-draft"
    }
  )
);
