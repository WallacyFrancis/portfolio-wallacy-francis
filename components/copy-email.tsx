"use client";

import { useState, type ReactNode } from "react";
import { useI18n } from "@/components/i18n-provider";

export function CopyEmail({ email, children }: { email: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const { ui } = useI18n();

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      data-copied={copied || undefined}
      aria-label={`${ui.copy.label} ${email}`}
      data-tooltip={copied ? ui.copy.done : ui.copy.action}
      data-tooltip-side="top"
      data-tooltip-align="end"
      className="group flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
    >
      {children}
    </button>
  );
}
