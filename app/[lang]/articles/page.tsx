import { Suspense } from "react";
import type { Metadata } from "next";
import { ArticleFilters, ArticleFiltersFallback } from "@/components/article-filters";
import { PageLayout } from "@/components/page-layout";
import { Box, BoxHeader, Spacer } from "@/components/ui";
import { getArticles, toMeta } from "@/lib/articles";
import { getPageContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { ui } = await getPageContent();
  return { title: ui.articles.metaTitle };
}

export default async function ArticlesPage() {
  const { ui } = await getPageContent();
  const articles = getArticles().map(toMeta);
  return (
    <PageLayout title={ui.articles.title} description={ui.articles.description}>
      <Spacer />
      <Box>
        <BoxHeader eyebrow={ui.articles.title} />
        {articles.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">{ui.articles.empty}</p>
        ) : (
          <Suspense fallback={<ArticleFiltersFallback articles={articles} />}>
            <ArticleFilters articles={articles} />
          </Suspense>
        )}
      </Box>
      <Spacer />
    </PageLayout>
  );
}
