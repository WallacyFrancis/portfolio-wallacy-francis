import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Box, BoxContent, BoxHeader, Spacer } from "@/components/ui";

export function PageLayout({ path, description, children }: { path: string; description: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-3xl" aria-label="Main content">
        <Spacer className="h-14" />
        <Box>
          <BoxHeader eyebrow={path.slice(1)} level={1} />
          <BoxContent>{description}</BoxContent>
        </Box>
        {children}
      </main>
      <Footer />
    </>
  );
}
