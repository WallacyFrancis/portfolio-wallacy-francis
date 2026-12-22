"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Messages } from "@/content/i18n/en";
import type { Locale } from "@/lib/i18n";

type I18n = {
  lang: Locale;
  ui: Messages;
  navLinks: { href: string; label: string }[];
  sections: { id: string; label: string }[];
};

const Context = createContext<I18n | null>(null);

export function I18nProvider({ value, children }: { value: I18n; children: ReactNode }) {
  return <Context value={value}>{children}</Context>;
}

export function useI18n() {
  const value = useContext(Context);
  if (!value) throw new Error("useI18n needs an I18nProvider");
  return value;
}
