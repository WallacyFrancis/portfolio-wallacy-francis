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
import "./globals.css";

import { CustomizerPanel } from "@/components/customizer";
import { PrefsScript } from "@/components/prefs-script";
import { BackToTop } from "@/components/scroll-widgets";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.name }],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <PrefsScript />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <ViewTransition>
          <div>{children}</div>
        </ViewTransition>
        <BackToTop />
        <CustomizerPanel />
      </body>
    </html>
  );
}
