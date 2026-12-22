"use client";

import type { MouseEvent } from "react";

export function ArticleBody({ html }: { html: string }) {
  const copy = async (event: MouseEvent) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(".copy-code");
    if (!button) return;
    const code = button.closest(".code-block")?.querySelector("code");
    await navigator.clipboard.writeText(code?.innerText ?? "");
    button.dataset.tooltip = "Copied!";
    setTimeout(() => (button.dataset.tooltip = "Copy code"), 1000);
  };

  return <article className="prose min-w-full" onClick={copy} dangerouslySetInnerHTML={{ __html: html }} />;
}
