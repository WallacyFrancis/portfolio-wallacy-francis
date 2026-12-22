import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getContent } from "@/content";
import { hasLocale } from "@/lib/i18n";

/** Content in the language of the current route. Server Components only. */
export async function getPageContent() {
  const current = await lang();
  if (!current || !hasLocale(current)) notFound();
  return getContent(current);
}
