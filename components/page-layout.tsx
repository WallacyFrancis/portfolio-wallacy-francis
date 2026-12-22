import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Box, BoxContent, BoxHeader, Pattern } from "@/components/ui";

export function PageLayout({ path, description, children }: { path: string; description: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-3xl" aria-label="Main content">
        <Pattern className="h-14" />
        <Box>
          <BoxHeader eyebrow={`~${path}`} level={1} />
          <BoxContent>{description}</BoxContent>
        </Box>
        {children}
      </main>
      <Footer />
    </>
  );
}
