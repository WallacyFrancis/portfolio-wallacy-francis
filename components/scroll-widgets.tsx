"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { HOME_SECTIONS } from "@/content/site";
import { buttonVariants, cn } from "@/lib/utils";

/** Roda `update` na rolagem e no redimensionamento. */
function useOnScroll(update: () => void) {
  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  });
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  usePathname();
  useOnScroll(() => setVisible(window.scrollY >= window.innerHeight));

  return (
    <button
      type="button"
      aria-label="Back to top"
      data-tooltip="Back to top"
      data-tooltip-side="top"
      data-tooltip-align="end"
      onClick={() => window.scrollTo({ top: 0 })}
      className={cn(
        buttonVariants({ size: "icon" }),
        "fixed right-4 bottom-[4rem] z-50 cursor-pointer !rounded-round transition-transform duration-150 lg:left-[calc(100vw/2+400px)]",
        !visible && "scale-0"
      )}
    >
      <ChevronUp />
    </button>
  );
}

export function SectionRail() {
  const [active, setActive] = useState(-1);

  useOnScroll(() => {
    const line = window.innerHeight * 0.35;
    let current = -1;
    HOME_SECTIONS.forEach((section, index) => {
      const target = document.getElementById(section.id);
      if (target && target.getBoundingClientRect().top <= line) current = index;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = HOME_SECTIONS.length - 1;
    }
    setActive(current);
  });

  return (
    <nav aria-label="Page sections" className="fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 rounded-lg border !border-solid bg-background p-2 xl:block">
      <ol className="flex flex-col gap-0.5">
        {HOME_SECTIONS.map((section, index) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={index === active ? "true" : undefined}
              className="group/item flex items-center gap-3 rounded-md py-1.5 pr-2 pl-2.5 font-mono text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=true]:bg-muted/60 aria-[current=true]:text-foreground motion-reduce:transition-none"
            >
              <span className="text-xs text-muted-foreground group-aria-[current=true]/item:text-brand">{String(index + 1).padStart(2, "0")}</span>
              <span className="flex-1">{section.label}</span>
              <span className="flex w-10 justify-end">
                <span className="h-0.5 w-4 rounded-round bg-muted-foreground/60 transition-[width,height,background-color] duration-300 ease-out group-hover/item:w-6 group-hover/item:bg-foreground group-aria-[current=true]/item:h-1 group-aria-[current=true]/item:w-10 group-aria-[current=true]/item:bg-brand-fill motion-reduce:transition-none" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useOnScroll(() => {
    const root = document.documentElement;
    const scrollable = root.scrollHeight - root.clientHeight;
    setProgress(scrollable > 0 ? Math.min(100, Math.ceil((root.scrollTop / scrollable) * 100)) : 0);
  });

  return (
    <div aria-hidden="true" className="fixed top-0 z-10 h-1 w-full bg-background">
      <div className="h-1 bg-brand-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}

export function Toc({ headings }: { headings: { slug: string; text: string; depth: number }[] }) {
  const items = headings.filter(heading => heading.depth < 3);
  const [active, setActive] = useState(items[0]?.slug);

  useOnScroll(() => {
    const passed = items.filter(item => {
      const element = document.getElementById(item.slug);
      return element && element.getBoundingClientRect().top < 120;
    });
    setActive((passed.at(-1) ?? items[0])?.slug);
  });

  useEffect(() => {
    document.querySelector("[data-toc-scroll] [data-active=true]")?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!items.length) return null;

  return (
    <aside className="absolute top-0 left-full hidden h-full pl-6 xl:block">
      <nav aria-label="On this page" className="sticky top-20 flex max-h-[calc(100dvh-12rem)] w-52 flex-col">
        <p className="mb-3 shrink-0 font-mono text-xs text-muted-foreground"><span className="text-brand">{"//"}</span> on this page</p>
        <div data-toc-scroll className="min-h-0 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin]">
          <ul className="border-l !border-solid">
            {items.map(item => (
              <li key={item.slug}>
                <a
                  href={`#${item.slug}`}
                  data-active={item.slug === active}
                  className="-ml-px block border-l-2 !border-solid !border-transparent py-1 pl-3 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:!border-brand data-[active=true]:text-foreground"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
}
