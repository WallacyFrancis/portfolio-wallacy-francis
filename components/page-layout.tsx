import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Box, BoxContent, BoxHeader, Spacer } from "@/components/ui";

export function PageLayout({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-3xl" aria-label="Main content">
        <Spacer className="h-14" />
        <Box>
          <BoxHeader eyebrow={title} level={1} />
          <BoxContent>{description}</BoxContent>
        </Box>
        {children}
      </main>
      <Footer />
    </>
  );
}
