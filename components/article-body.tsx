"use client";

import type { MouseEvent } from "react";
import { useI18n } from "@/components/i18n-provider";

export function ArticleBody({ html }: { html: string }) {
  const { ui } = useI18n();
  const copy = async (event: MouseEvent) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(".copy-code");
    if (!button) return;
    const code = button.closest(".code-block")?.querySelector("code");
    await navigator.clipboard.writeText(code?.innerText ?? "");
    button.dataset.tooltip = ui.copyCode.done;
    setTimeout(() => (button.dataset.tooltip = ui.copyCode.action), 1000);
  };

  return <article className="prose min-w-full" onClick={copy} dangerouslySetInnerHTML={{ __html: html }} />;
}
