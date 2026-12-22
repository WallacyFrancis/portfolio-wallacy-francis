import { Suspense } from "react";
import type { Metadata } from "next";
import { ArticleFilters, ArticleFiltersFallback } from "@/components/article-filters";
import { PageLayout } from "@/components/page-layout";
import { Box, BoxHeader, Pattern } from "@/components/ui";
import { getArticles, toMeta } from "@/lib/articles";

export const metadata: Metadata = { title: "Software Engineering Notes" };

export default function ArticlesPage() {
  const articles = getArticles().map(toMeta);
  return (
    <PageLayout path="/articles" description="Notes on backend, frontend and system design: deep dives, series and hands-on guides.">
      <Pattern />
      <Box>
        <BoxHeader eyebrow="articles" />
        <Suspense fallback={<ArticleFiltersFallback articles={articles} />}>
          <ArticleFilters articles={articles} />
        </Suspense>
      </Box>
      <Pattern />
    </PageLayout>
  );
}
