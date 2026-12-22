"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Check, Monitor, Moon, Palette, RotateCcw, Sparkles, Sun, X } from "lucide-react";
import { ACCENTS, CUSTOMIZER_SEEN_KEY, DEFAULT_PREFS, applyPrefs, prefersDark, readPrefs, savePrefs, type Prefs } from "@/lib/prefs";
import { cn, iconButtonGhostClass } from "@/lib/utils";

const TOGGLE = "site:toggle-customizer";
const STATE = "site:customizer-state";

export function CustomizerTrigger() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    setSeen(localStorage.getItem(CUSTOMIZER_SEEN_KEY) === "1");
    const onState = (event: Event) => {
      setOpen((event as CustomEvent<boolean>).detail);
      setSeen(true);
    };
    document.addEventListener(STATE, onState);
    return () => document.removeEventListener(STATE, onState);
  }, []);

  return (
    <button
      type="button"
      data-customizer-open
      onClick={() => document.dispatchEvent(new Event(TOGGLE))}
      aria-label="Customize the site"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls="customizer"
      data-tooltip="Customize"
      data-tooltip-align="end"
      className={cn(iconButtonGhostClass, "group relative")}
    >
      <Palette className="transition-colors group-hover:text-brand motion-reduce:transition-none" />
      {!seen && (
        <span aria-hidden="true" className="absolute top-1 right-1 flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-fill opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-brand-fill" />
        </span>
      )}
    </button>
  );
}

/** Switches theme with a circular reveal starting at the clicked button. */
function changePrefs(next: Prefs, origin: Element | null, commit: () => void) {
  const root = document.documentElement;
  const themeFlips = root.classList.contains("dark") !== prefersDark(next);
  savePrefs(next);
  const update = () => {
    applyPrefs(next);
    commit();
  };
  if (!themeFlips || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition) {
    update();
    return;
  }
  const rect = origin?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.classList.add("theme-transition");
  const transition = document.startViewTransition(() => flushSync(update));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => undefined);
  transition.finished.finally(() => root.classList.remove("theme-transition"));
}

type Option = { value: string; label: string; icon: ReactNode };

function Segmented({ name, legend, hint, options, value, onChange }: {
  name: keyof Prefs;
  legend: string;
  hint?: string;
  options: Option[];
  value: string;
  onChange: (name: keyof Prefs, value: string, origin: Element | null) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 font-mono text-xs text-muted-foreground">{legend}</legend>
      <div className="flex gap-1 rounded-lg border !border-solid p-1">
        {options.map(option => (
          <label key={option.value} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors select-none hover:text-foreground has-[:checked]:bg-muted has-[:checked]:font-medium has-[:checked]:text-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand motion-reduce:transition-none [&_svg]:size-4 [&:has(:checked)_[data-option-icon]]:text-brand">
            <input type="radio" name={name} value={option.value} checked={value === option.value}
              onChange={event => onChange(name, option.value, event.target.closest("label"))} className="sr-only" />
            <span data-option-icon className="flex items-center">{option.icon}</span>
            {option.label}
          </label>
        ))}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </fieldset>
  );
}

const corner = (radius: number) => <span className="size-3.5 border-2 !border-solid border-current" style={{ borderRadius: radius }} />;
const line = (style: "dashed" | "solid") => <span className="w-4 border-t-2 border-current" style={{ borderTopStyle: style }} />;

export function CustomizerPanel() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const isTrigger = (node: Node) => [...document.querySelectorAll("[data-customizer-open]")].some(trigger => trigger.contains(node));
    const announce = (open: boolean) => document.dispatchEvent(new CustomEvent(STATE, { detail: open }));
    const close = () => {
      if (!dialog.open) return;
      dialog.close();
      announce(false);
    };
    const toggle = () => {
      if (dialog.open) return close();
      setPrefs(readPrefs());
      dialog.show();
      localStorage.setItem(CUSTOMIZER_SEEN_KEY, "1");
      announce(true);
      dialog.focus();
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!dialog.contains(target) && !isTrigger(target)) close();
    };
    const onClose = () => close();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => applyPrefs(readPrefs());

    setPrefs(readPrefs());
    document.addEventListener(TOGGLE, toggle);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    dialog.querySelector("[data-close]")?.addEventListener("click", onClose);
    media.addEventListener("change", onScheme);
    return () => {
      document.removeEventListener(TOGGLE, toggle);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      dialog.querySelector("[data-close]")?.removeEventListener("click", onClose);
      media.removeEventListener("change", onScheme);
    };
  }, []);

  const change = (name: keyof Prefs, value: string, origin: Element | null) => {
    const next = { ...prefs, [name]: value } as Prefs;
    changePrefs(next, origin, () => setPrefs(next));
  };

  return (
    <dialog
      ref={dialogRef}
      id="customizer"
      data-customizer
      aria-labelledby="customizer-title"
      tabIndex={-1}
      className="fixed inset-x-0 top-auto bottom-0 z-[80] m-0 flex max-h-[85dvh] w-full max-w-none flex-col overflow-hidden rounded-t-xl border-t !border-solid bg-background p-0 text-foreground outline-none not-[[open]]:hidden sm:top-12 sm:right-0 sm:left-auto sm:h-[calc(100dvh-3rem)] sm:max-h-none sm:w-[360px] sm:rounded-none sm:border-t-0 sm:border-l"
    >
      <div className="flex items-start justify-between gap-4 border-b !border-solid p-5">
        <div>
          <p className="font-mono text-xs text-muted-foreground"><span className="text-brand">{"//"}</span> customize</p>
          <h2 id="customizer-title" className="mt-1 text-xl font-black">Make it yours</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pick how this site looks. Your choices stay on this device.</p>
        </div>
        <button type="button" data-close aria-label="Close" data-tooltip="Close · Esc" data-tooltip-align="end" className={iconButtonGhostClass}>
          <X />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        <Segmented name="theme" legend="theme" value={prefs.theme} onChange={change} options={[
          { value: "light", label: "Light", icon: <Sun /> },
          { value: "dark", label: "Dark", icon: <Moon /> },
          { value: "system", label: "Auto", icon: <Monitor /> },
        ]} />

        <fieldset className="space-y-2">
          <legend className="mb-2 font-mono text-xs text-muted-foreground">
            accent · <span className="text-foreground">{ACCENTS.find(accent => accent.value === prefs.accent)?.label}</span>
          </legend>
          <div className="flex gap-3">
            {ACCENTS.map(accent => (
              <label key={accent.value} data-tooltip={accent.label} data-tooltip-side="top"
                className="group flex size-9 cursor-pointer items-center justify-center rounded-round ring-offset-2 ring-offset-background transition-shadow has-[:checked]:ring-2 has-[:checked]:ring-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-brand"
                style={{ backgroundColor: accent.swatch }}>
                <input type="radio" name="accent" value={accent.value} aria-label={accent.label} checked={prefs.accent === accent.value}
                  onChange={event => change("accent", accent.value, event.target.closest("label"))} className="sr-only" />
                <Check className="hidden size-4 text-black group-has-[:checked]:block" />
              </label>
            ))}
          </div>
        </fieldset>

        <Segmented name="corners" legend="corners" value={prefs.corners} onChange={change} options={[
          { value: "sharp", label: "Sharp", icon: corner(0) },
          { value: "soft", label: "Soft", icon: corner(5) },
        ]} />
        <Segmented name="lines" legend="lines" value={prefs.lines} onChange={change} options={[
          { value: "dashed", label: "Dashed", icon: line("dashed") },
          { value: "solid", label: "Solid", icon: line("solid") },
        ]} />
        <Segmented name="iconMotion" legend="icon animation" hint="Icons give a little wiggle when you hover a link or button." value={prefs.iconMotion} onChange={change} options={[
          { value: "on", label: "On", icon: <Sparkles /> },
          { value: "off", label: "Off", icon: <span className="size-4" /> },
        ]} />
      </div>

      <div className="flex items-center justify-between gap-4 border-t !border-solid px-5 py-3">
        <p className="font-mono text-xs text-muted-foreground">saved on this device</p>
        <button type="button" onClick={event => changePrefs(DEFAULT_PREFS, event.currentTarget, () => setPrefs(DEFAULT_PREFS))}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand motion-reduce:transition-none [&_svg]:size-3.5">
          <RotateCcw />
          reset
        </button>
      </div>
    </dialog>
  );
}
