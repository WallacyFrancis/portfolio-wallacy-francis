"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { useI18n } from "@/components/i18n-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { PROFILE } from "@/content/site";
import { localePath, stripLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Morph = { source: HTMLElement; target: HTMLElement; clone: HTMLElement };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

function makeClone(source: HTMLElement): HTMLElement {
  const clone = source.cloneNode(true) as HTMLElement;
  const style = getComputedStyle(source);
  for (const property of ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing"] as const) {
    clone.style[property] = style[property];
  }
  clone.style.margin = "0";
  clone.setAttribute("aria-hidden", "true");
  clone.classList.add("pointer-events-none", "fixed", "top-0", "left-0", "z-[60]", "origin-center", "will-change-transform");
  clone.hidden = true;
  document.body.append(clone);
  return clone;
}

function place({ source, target, clone }: Morph, t: number) {
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (from.width === 0) return;
  const scale = lerp(1, to.width / from.width, t);
  const x = lerp(from.left + from.width / 2, to.left + to.width / 2, t);
  const y = lerp(from.top + from.height / 2, to.top + to.height / 2, t);
  clone.style.width = `${from.width}px`;
  clone.style.height = `${from.height}px`;
  clone.style.transform = `translate(${x - from.width / 2}px, ${y - from.height / 2}px) scale(${scale})`;
  clone.hidden = false;
}

/** On the home page, avatar and name "fly" from the profile to the header on scroll. */
function useProfileMorph(ref: React.RefObject<HTMLElement | null>, pathname: string) {
  useEffect(() => {
    const nav = ref.current;
    const profile = document.querySelector<HTMLElement>("[data-profile]");
    if (!nav || !profile || pathname !== "/") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fading = Array.from(profile.querySelectorAll<HTMLElement>("[data-profile-fade]"));
    const morphs: Morph[] = [
      ["[data-profile-avatar] img", "[data-header-avatar]"],
      ["[data-profile-name]", "[data-header-name]"],
    ].flatMap(([from, to]) => {
      const source = profile.querySelector<HTMLElement>(from);
      const target = nav.querySelector<HTMLElement>(to);
      return source && target ? [{ source, target, clone: makeClone(source) }] : [];
    });

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = profile.getBoundingClientRect();
      const raw = clamp((nav.getBoundingClientRect().bottom - box.top) / (box.height * 0.85));
      const progress = reduceMotion ? (raw >= 1 ? 1 : 0) : raw;
      const t = smooth(progress);
      const flying = progress > 0 && progress < 1;

      nav.dataset.avatarDocked = progress >= 1 ? "true" : "false";
      const wipe = smooth(clamp(progress / 0.6));
      for (const element of fading) {
        element.style.clipPath = progress > 0 ? `inset(${wipe * 100}% 0 0 0)` : "";
        element.style.translate = progress > 0 ? `0 ${-wipe * 8}px` : "";
      }
      for (const morph of morphs) {
        morph.source.style.visibility = progress > 0 ? "hidden" : "";
        if (flying) place(morph, t);
        else morph.clone.hidden = true;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      for (const morph of morphs) {
        morph.clone.remove();
        morph.source.style.visibility = "";
      }
      for (const element of fading) {
        element.style.clipPath = "";
        element.style.translate = "";
      }
    };
  }, [ref, pathname]);
}

export function NavbarShell({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = stripLocale(usePathname());
  const { lang, navLinks } = useI18n();
  const ref = useRef<HTMLElement>(null);
  useProfileMorph(ref, pathname);

  return (
    <nav
      ref={ref}
      data-avatar-docked={pathname !== "/"}
      className={cn(
        "group/nav sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2">
        <Link href={localePath(lang, "/")} className="invisible flex min-w-0 items-center gap-2 group-data-[avatar-docked=true]/nav:visible">
          <span aria-hidden="true" data-header-avatar className="size-7 shrink-0 rounded-md ring-1 ring-border ring-offset-1 ring-offset-background">
            <img src={PROFILE.avatar} alt="" width={28} height={28} className="size-7 rounded-md object-cover" />
          </span>
          <span
            data-header-name
            style={{ fontFamily: "Roboto Condensed" }}
            className="inline-flex min-w-0 items-center gap-x-[0.33em] text-sm font-black whitespace-nowrap sm:text-lg"
          >
            {PROFILE.displayName}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            {navLinks.map(link => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={localePath(lang, link.href)}
                  className={cn(
                    "group relative flex flex-col items-center justify-center text-xs font-medium text-foreground/70 duration-150 hover:text-primary lg:text-sm",
                    link.href === "/" && "hidden sm:flex"
                  )}
                >
                  <span className={cn("link-underline", active && "text-primary")} data-active={active || undefined}>
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-1.5">
            {children}
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}
