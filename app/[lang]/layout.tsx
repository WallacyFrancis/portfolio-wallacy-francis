import { ViewTransition, type ReactNode } from "react";
import type { Metadata } from "next";

import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/geist-sans/700.css";
import "@fontsource/geist-sans/800.css";
import "@fontsource/geist-sans/900.css";
import "@fontsource/roboto-condensed/400.css";
import "@fontsource/roboto-condensed/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "../globals.css";

import { I18nProvider } from "@/components/i18n-provider";
import { BackToTop } from "@/components/scroll-widgets";
import { getPageContent } from "@/lib/content";
import { HTML_LANG, LOCALES } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map(lang => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPageContent();
  return {
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    authors: [{ name: site.name }],
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { lang, ui, navLinks, sections } = await getPageContent();
  return (
    <html lang={HTML_LANG[lang]} className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="relative min-h-screen overflow-x-hidden">
        <I18nProvider value={{ lang, ui, navLinks, sections: sections.map(({ id, label }) => ({ id, label })) }}>
          <ViewTransition>
            <div>{children}</div>
          </ViewTransition>
          <BackToTop />
        </I18nProvider>
      </body>
    </html>
  );
}
