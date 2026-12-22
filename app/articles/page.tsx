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
    <PageLayout path="/articles" description="Notes on frontend engineering, architecture, and automation.">
      <Pattern />
      <Box>
        <BoxHeader eyebrow="articles" />
        {articles.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">No articles published yet.</p>
        ) : (
          <Suspense fallback={<ArticleFiltersFallback articles={articles} />}>
            <ArticleFilters articles={articles} />
          </Suspense>
        )}
      </Box>
      <Pattern />
    </PageLayout>
  );
}
