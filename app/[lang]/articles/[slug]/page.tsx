import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleBody } from "@/components/article-body";
import { Footer } from "@/components/footer";
import { ArticleItem } from "@/components/items";
import { Navbar } from "@/components/navbar";
import { ReadingProgress, Toc } from "@/components/scroll-widgets";
import { Box, BoxContent, BoxHeader, LinkBtn, Spacer } from "@/components/ui";
import { getArticles, renderArticle, toMeta } from "@/lib/articles";
import { capitalizeFirstLetter } from "@/lib/utils";
import { getPageContent } from "@/lib/content";
import { localePath } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(article => ({ slug: article.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticles().find(item => item.id === slug);
  return { title: article?.title, description: article?.description };
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { lang, ui } = await getPageContent();
  const articles = getArticles();
  const index = articles.findIndex(item => item.id === slug);
  const article = articles[index];
  if (!article) notFound();

  const { html, headings } = await renderArticle(article.body);
  const prev = articles[index + 1];
  const next = articles[index - 1];
  const inSeries = article.series
    ? articles.filter(other => other.series === article.series && other.id !== article.id).slice(0, 3)
    : [];

  return (
    <>
      <ReadingProgress key={slug} />
      <Navbar className="top-1" />
      <main aria-label="Main content" className="min-h-screen">
        <div className="mx-auto max-w-3xl">
          <Spacer className="h-14">
            <LinkBtn label={ui.articles.back} tooltip={ui.articles.back} tooltipSide="right" iconOnly className="absolute bottom-2 left-2 z-1" href={localePath(lang, "/articles")}>
              <ArrowLeft />
            </LinkBtn>
          </Spacer>
          <Box>
            <BoxHeader className="font-mono text-sm text-muted-foreground">
              {dateFormat.format(article.published).replace(/\//g, ".")} • {article.readTime}
            </BoxHeader>
            <Spacer />
            <BoxHeader>
              <h1 className="text-2xl !font-black md:text-3xl">{capitalizeFirstLetter(article.title)}</h1>
            </BoxHeader>
            <Spacer />
          </Box>
        </div>

        <div className="relative mx-auto flex max-w-3xl">
          <Box className="min-w-full">
            <BoxContent className="pt-8">
              <ArticleBody html={html} />
            </BoxContent>
          </Box>
          <Toc key={slug} headings={headings} />
        </div>

        <div className="mx-auto max-w-3xl">
          {(prev || next) && (
            <>
              <Spacer />
              <nav aria-label={ui.articles.more} className="grid divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {prev ? (
                  <Link href={localePath(lang, `/articles/${prev.id}`)} className="group flex flex-col gap-1 p-4 transition-colors hover:bg-muted/40">
                    <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1 group-hover:text-brand" />
                      {ui.articles.previous}
                    </span>
                    <span className="font-semibold"><span className="link-underline">{prev.title}</span></span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link href={localePath(lang, `/articles/${next.id}`)} className="group flex flex-col items-end gap-1 p-4 text-right transition-colors hover:bg-muted/40">
                    <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      {ui.articles.next}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                    </span>
                    <span className="font-semibold"><span className="link-underline">{next.title}</span></span>
                  </Link>
                )}
              </nav>
            </>
          )}
          {inSeries.length > 0 && (
            <>
              <Spacer />
              <Box>
                <BoxHeader className="pb-4" eyebrow={`${ui.articles.moreIn} ${article.series}`} />
                <div className="flex w-full flex-col">
                  {inSeries.map(item => (
                    <ArticleItem key={item.id} article={toMeta(item)} lang={lang} />
                  ))}
                </div>
              </Box>
            </>
          )}
          <Spacer />
        </div>
      </main>
      <Footer />
    </>
  );
}
