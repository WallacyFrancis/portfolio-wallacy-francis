/** Language routing helpers, safe to import on server and client. */
export const LOCALES = ["en", "pt", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const HTML_LANG: Record<Locale, string> = { en: "en", pt: "pt-BR", es: "es" };
export const DATE_LOCALE: Record<Locale, string> = { en: "en-GB", pt: "pt-BR", es: "es-ES" };

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** "/en/projects" and "/pt/projects" both become "/projects". */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return hasLocale(first) ? `/${rest.join("/")}` : pathname;
}

/** English lives at the root, the other languages under a prefix. */
export function localePath(lang: Locale, href: string): string {
  if (lang === DEFAULT_LOCALE || !href.startsWith("/")) return href;
  return `/${lang}${href === "/" ? "" : href.startsWith("/#") ? href.slice(1) : href}`;
}
