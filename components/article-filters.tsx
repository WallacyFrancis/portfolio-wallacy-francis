"use client";

import { useSearchParams } from "next/navigation";
import { ListOrdered } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { ArticleItem } from "@/components/items";
import type { ArticleMeta } from "@/lib/articles";
import { localePath } from "@/lib/i18n";
import { humanize } from "@/lib/utils";

type Filter = { key: "category" | "series"; value: string };

const chipClass =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border !border-solid px-2.5 text-sm transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-pressed:!border-brand aria-pressed:bg-muted/40 motion-reduce:transition-none";

function countBy(values: string[]) {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}

function FilterList({ articles, requested }: { articles: ArticleMeta[]; requested: Filter }) {
  const { lang, ui } = useI18n();
  const filters = [
    { key: "category" as const, value: "", count: articles.length },
    ...countBy(articles.map(a => a.category)).map(([value, count]) => ({ key: "category" as const, value, count })),
    ...countBy(articles.flatMap(a => (a.series ? [a.series] : []))).map(([value, count]) => ({ key: "series" as const, value, count })),
  ];
  const same = (a: Filter, b: Filter) => a.key === b.key && a.value === b.value;
  const active = filters.find(filter => same(filter, requested)) ?? filters[0];
  const visible = articles
    .filter(article => !active.value || article[active.key] === active.value)
    .sort((a, b) => (active.key === "series" ? a.published - b.published : b.published - a.published));

  const select = (filter: Filter) => {
    const query = same(filter, active) || !filter.value ? "" : `?${filter.key}=${filter.value}`;
    const next = localePath(lang, `/articles${query}`);
    window.history.replaceState(null, "", next);
  };

  return (
    <>
      <div role="group" aria-label={ui.articles.filter} className="flex flex-wrap gap-2 p-4">
        {filters.map(filter => (
          <button type="button" key={`${filter.key}-${filter.value}`} className={chipClass} aria-pressed={same(filter, active)} onClick={() => select(filter)}>
            {filter.key === "series" && <ListOrdered className="size-3.5 text-brand" />}
            <span>{filter.value ? humanize(filter.value) : ui.articles.all}</span>
            {filter.key === "series" && <span className="font-mono text-xs text-muted-foreground">{ui.articles.series}</span>}
            <span className="font-mono text-xs text-muted-foreground">{filter.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{`${visible.length} ${ui.articles.count}`}</p>
      <div className="flex w-full flex-col">
        {visible.map(article => (
          <ArticleItem key={article.id} article={article} lang={lang} />
        ))}
      </div>
    </>
  );
}

export function ArticleFiltersFallback({ articles }: { articles: ArticleMeta[] }) {
  return <FilterList articles={articles} requested={{ key: "category", value: "" }} />;
}

export function ArticleFilters({ articles }: { articles: ArticleMeta[] }) {
  const params = useSearchParams();
  const series = params.get("series");
  const requested: Filter = series ? { key: "series", value: series } : { key: "category", value: params.get("category") ?? "" };
  return <FilterList articles={articles} requested={requested} />;
}
