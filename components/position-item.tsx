"use client";

import { useId, useState } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Badge } from "@/components/ui";
import type { ExperiencePosition } from "@/content/site";

export function PositionItem({
  position,
  html,
  defaultOpen,
}: {
  position: ExperiencePosition;
  html: string;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const { ui } = useI18n();

  return (
    <div className="group/position" data-open={open}>
      <div className="block w-full text-left">
        <div className="relative z-1 mb-1 flex items-center space-x-3">
          <Code2 className="size-4 bg-background" />
          <h3 className="text-base font-black underline-offset-4">{position.title}</h3>
        </div>
        <span className="flex items-center gap-2 pl-7 font-mono text-sm text-muted-foreground">{position.year}</span>
      </div>

      <div className="mt-2 mb-3">
        <div
          id={panelId}
          inert={!open}
          className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-data-[open=true]/position:grid-rows-[1fr] motion-reduce:transition-none"
        >
          <div className="overflow-hidden">
            <div
              className="ml-7 max-w-[65ch] text-sm leading-6 text-foreground/80 [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:font-mono [&_li]:before:text-brand [&_li]:before:content-['▸'] [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:space-y-2.5"
              dangerouslySetInnerHTML={{ __html: html }}
            />
            {position.skills.length > 0 && (
              <div className="mt-2 ml-7 flex max-w-full flex-wrap items-center justify-start gap-1.5 py-2">
                {position.skills.map(skill => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(value => !value)}
          className="mt-1 ml-7 flex cursor-pointer items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <span>{open ? ui.home.showLess : ui.home.showMore}</span>
          <ChevronDown className="size-3 transition-transform duration-300 group-data-[open=true]/position:rotate-180" />
        </button>
      </div>
    </div>
  );
}
