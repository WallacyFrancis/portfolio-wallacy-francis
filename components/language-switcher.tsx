"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Globe } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { HTML_LANG, localePath, stripLocale, type Locale } from "@/lib/i18n";
import { cn, iconButtonGhostClass } from "@/lib/utils";

// Drawn as SVG because flag emojis do not render on Windows.
const star = "M0-5 1.2-1.6 4.8-1.5 1.9.6 2.9 4 0 2-2.9 4-1.9.6-4.8-1.5-1.2-1.6z";

const LANGUAGES: { lang: Locale; name: string; flag: ReactNode }[] = [
  {
    lang: "en",
    name: "English",
    flag: (
      <>
        <path fill="#b22234" d="M0 0h60v40H0z" />
        <path stroke="#fff" strokeWidth="3.08" d="M0 4.6h60M0 10.8h60M0 16.9h60M0 23.1h60M0 29.2h60M0 35.4h60" />
        <path fill="#3c3b6e" d="M0 0h28v21.5H0z" />
        <g fill="#fff">
          {[6, 14, 22].map(x => [6, 15].map(y => <path key={`${x}-${y}`} d={star} transform={`translate(${x} ${y}) scale(.6)`} />))}
        </g>
      </>
    ),
  },
  {
    lang: "pt",
    name: "Português",
    flag: (
      <>
        <path fill="#009c3b" d="M0 0h60v40H0z" />
        <path fill="#ffdf00" d="M30 4 55 20 30 36 5 20z" />
        <circle cx="30" cy="20" r="9.5" fill="#002776" />
        <path fill="none" stroke="#fff" strokeWidth="1.6" d="M21 18c6-2 13-1 18 4" />
      </>
    ),
  },
  {
    lang: "es",
    name: "Español",
    flag: (
      <>
        <path fill="#aa151b" d="M0 0h60v40H0z" />
        <path fill="#f1bf00" d="M0 10h60v20H0z" />
        <path fill="#aa151b" d="M14 15h8v7q0 4-4 4t-4-4z" />
      </>
    ),
  },
];

function Flag({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" className="h-3.5 w-[21px] shrink-0 rounded-[2px]">
      {children}
    </svg>
  );
}

export function LanguageSwitcher() {
  const { lang, ui } = useI18n();
  const path = stripLocale(usePathname());
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onPointer = (event: PointerEvent) => !ref.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-label={ui.language.label}
        aria-expanded={open}
        aria-controls="language-menu"
        data-tooltip={open ? undefined : ui.language.label}
        data-tooltip-align="end"
        className={cn(iconButtonGhostClass, "group")}
      >
        <Globe className="transition-colors group-hover:text-brand motion-reduce:transition-none" />
      </button>

      <ul id="language-menu" hidden={!open} className="absolute top-full right-0 z-[70] mt-2 w-40 rounded-lg border !border-solid bg-popover p-1 shadow-xl">
        {LANGUAGES.map(language => (
          <li key={language.lang}>
            {/* A plain link: the whole document changes language. */}
            <a
              href={localePath(language.lang, path)}
              hrefLang={HTML_LANG[language.lang]}
              lang={HTML_LANG[language.lang]}
              aria-current={language.lang === lang ? "true" : undefined}
              className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=true]:text-foreground"
            >
              <Flag>{language.flag}</Flag>
              <span className="flex-1">{language.name}</span>
              {language.lang === lang && <Check className="size-3.5 text-brand" />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
