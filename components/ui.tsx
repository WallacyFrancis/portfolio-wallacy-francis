import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants, cn, iconButtonClass } from "@/lib/utils";

type Base = { className?: string; children?: ReactNode };

export function Box({ className, children }: Base) {
  return (
    <section className={cn("md:border-x", className)} data-reveal="true">
      {children}
    </section>
  );
}

export function BoxHeader({
  className,
  eyebrow,
  id,
  level = 2,
  children,
}: Base & { eyebrow?: string; id?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={cn("relative px-4", eyebrow ? "pt-4" : "py-2", className)}>
      {eyebrow && (
        <Heading id={id} className="scroll-mt-20 !font-mono text-sm font-normal text-muted-foreground">
          <span className="text-brand">{"//"}</span> {eyebrow}
        </Heading>
      )}
      {children}
    </div>
  );
}

export function BoxContent({ className, children }: Base) {
  return <div className={cn("p-4 text-sm", className)}>{children}</div>;
}

export function Pattern({ className, children }: Base) {
  return (
    <div
      className={cn(
        "screen-line-before screen-line-after relative flex h-4 w-full md:border-x",
        "before:absolute before:-left-[100vw] before:h-full before:w-[200vw]",
        "before:bg-[image:radial-gradient(var(--pattern-foreground)_2px,_transparent_2px)] before:bg-[size:15px_15px]",
        "before:[--pattern-foreground:var(--color-black)]/5 dark:before:[--pattern-foreground:var(--color-white)]/5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Badge({ children }: Base) {
  return (
    <span className="inline-flex items-center rounded-md border !border-solid px-2 py-0.5 text-xs">
      {children}
    </span>
  );
}

export function LinkBtn({
  href,
  label,
  external,
  className,
  iconOnly,
  variant = "ghost",
  tooltip,
  tooltipSide,
  children,
}: Base & {
  href: string;
  label: string;
  external?: boolean;
  iconOnly?: boolean;
  variant?: "default" | "ghost";
  tooltip?: string;
  tooltipSide?: "top" | "right";
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      className={cn(
        iconOnly ? cn(iconButtonClass, "bg-background") : cn(buttonVariants({ variant }), "!rounded-round"),
        className
      )}
      aria-label={label}
      data-tooltip={tooltip}
      data-tooltip-side={tooltipSide}
    >
      {children}
    </Link>
  );
}

export function ListThumbnail({ image, children }: Base & { image?: string }) {
  return (
    <div className="hidden h-20 w-32 shrink-0 overflow-hidden rounded-md border !border-solid bg-muted/40 transition-[translate,border-color,box-shadow] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:!border-brand/60 group-hover:shadow-lg group-hover:shadow-brand-fill/15 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:block">
      {image ? (
        <img
          src={image}
          alt=""
          width={128}
          height={80}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div className="flex size-full items-center justify-center text-muted-foreground transition-[color,scale] duration-300 ease-out group-hover:scale-110 group-hover:text-brand motion-reduce:transition-none">
          {children}
        </div>
      )}
    </div>
  );
}
