"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Briefcase, CornerDownLeft, ExternalLink, FileText, FolderCode, Hash, NotebookPen, Search as SearchIcon, TextSearch } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import type { SearchEntry } from "@/lib/search";
import { cn, iconButtonGhostClass } from "@/lib/utils";

const ICONS = { page: FileText, section: Hash, article: NotebookPen, project: FolderCode, work: Briefcase, link: ExternalLink, content: TextSearch };
const GROUP_ORDER = ["pages", "sections", "articles", "projects", "experience", "links"];
const PER_GROUP = 5;

type Row = SearchEntry & { excerpt?: [string, string, string] };

const words = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}+#.]+/u).filter(Boolean);

function score(entry: SearchEntry, terms: string[]): number {
  const titleWords = words(entry.title);
  const allWords = [...titleWords, ...words(entry.subtitle ?? ""), ...words(entry.keywords ?? "")];
  const hits = (pool: string[]) => terms.every(term => pool.some(word => word.startsWith(term)));
  if (!hits(allWords)) return 0;
  if (entry.title.toLowerCase().startsWith(terms.join(" "))) return 3;
  return hits(titleWords) ? 2 : 1;
}

function search(entries: SearchEntry[], query: string): { group: string; rows: Row[] }[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const picked = terms.length
    ? entries.map(entry => ({ entry, rank: score(entry, terms) })).filter(({ rank }) => rank > 0).sort((a, b) => b.rank - a.rank).map(({ entry }) => entry)
    : entries.filter(entry => entry.pinned);

  const groups = GROUP_ORDER.map(group => {
    const rows: Row[] = picked.filter(entry => entry.group === group);
    return { group, rows: terms.length ? rows.slice(0, PER_GROUP) : rows };
  });

  if (query.length >= 2) {
    const shown = new Set(groups.flatMap(({ rows }) => rows.map(row => row.url)));
    const needle = query.toLowerCase();
    const content = entries.flatMap((entry): Row[] => {
      const at = entry.text?.toLowerCase().indexOf(needle) ?? -1;
      if (at < 0 || shown.has(entry.url)) return [];
      const text = entry.text!;
      const start = Math.max(0, at - 30);
      return [{ ...entry, icon: "content", excerpt: [text.slice(start, at), text.slice(at, at + needle.length), text.slice(at + needle.length, at + 80)] }];
    });
    groups.push({ group: "content", rows: content.slice(0, 6) });
  }

  return groups.filter(({ rows }) => rows.length > 0);
}

const kbd = "rounded-sm border !border-solid px-1";

export function Search({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const { ui } = useI18n();
  const text = ui.search;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(false);

  const groups = useMemo(() => search(entries, query.trim()), [entries, query]);
  const rows = groups.flatMap(group => group.rows);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    dialog.showModal();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    setMac(/mac|iphone|ipad/i.test(navigator.userAgent));
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.matches?.("input, textarea") || target.isContentEditable;
      const shortcut = (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing);
      if (!shortcut) return;
      event.preventDefault();
      if (dialogRef.current?.open) close();
      else open();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.getElementById(`search-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (row: Row) => {
    close();
    if (!row.url) return;
    if (row.external) window.open(row.url, "_blank", "noopener,noreferrer");
    else router.push(row.url);
  };

  let offset = 0;

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={text.title}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        data-tooltip={`${text.button} · ${mac ? "⌘K" : "Ctrl K"}`}
        data-tooltip-align="end"
        className={cn(iconButtonGhostClass, "group")}
      >
        <SearchIcon className="transition-colors group-hover:text-brand motion-reduce:transition-none" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={text.title}
        onClick={event => event.target === dialogRef.current && close()}
        className="m-auto mt-[8vh] w-[min(620px,calc(100vw-2rem))] overflow-hidden rounded-xl border !border-solid bg-background p-0 text-foreground shadow-2xl backdrop:bg-background/70 backdrop:backdrop-blur-sm sm:mt-[12vh]"
      >
        <div className="flex items-center gap-3 border-b !border-solid px-4">
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            role="combobox"
            aria-label={text.input}
            aria-expanded="true"
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={rows.length ? `search-option-${active}` : undefined}
            placeholder={text.placeholder}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={event => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const step = event.key === "ArrowDown" ? 1 : -1;
                if (rows.length) setActive((active + step + rows.length) % rows.length);
              }
              if (event.key === "Enter" && rows[active]) {
                event.preventDefault();
                go(rows[active]);
              }
            }}
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded-sm border !border-solid px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">esc</kbd>
        </div>

        <div id="search-results" role="listbox" aria-label={text.results} className="max-h-[min(60vh,460px)] overflow-y-auto overscroll-contain p-2">
          {groups.map(({ group, rows: groupRows }) => {
            const start = offset;
            offset += groupRows.length;
            return (
              <div key={group} role="group" aria-label={text.groups[group as keyof typeof text.groups]} className="not-first:mt-2">
                <div className="px-3 pt-2 pb-1 font-mono text-[11px] text-muted-foreground">
                  <span className="text-brand">{"// "}</span>
                  {text.groups[group as keyof typeof text.groups]}
                </div>
                {groupRows.map((row, i) => {
                  const index = start + i;
                  const Icon = ICONS[row.icon];
                  return (
                    <button
                      type="button"
                      key={`${row.title}-${row.url}`}
                      id={`search-option-${index}`}
                      role="option"
                      aria-selected={index === active}
                      onMouseMove={() => setActive(index)}
                      onClick={() => go(row)}
                      className="group/option flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-left text-sm outline-none aria-selected:bg-muted"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-md border !border-solid text-muted-foreground group-aria-selected/option:!border-brand/60 group-aria-selected/option:text-brand">
                        <Icon className="size-4" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-medium">{row.title}</span>
                        {row.excerpt && (
                          <span className="truncate text-xs text-muted-foreground">
                            {row.excerpt[0]}
                            <mark className="bg-transparent text-foreground underline decoration-brand underline-offset-2">{row.excerpt[1]}</mark>
                            {row.excerpt[2]}
                          </span>
                        )}
                      </span>
                      <span className="hidden shrink-0 font-mono text-[11px] text-muted-foreground group-aria-selected/option:hidden sm:block">{row.subtitle}</span>
                      <span className="hidden shrink-0 text-muted-foreground group-aria-selected/option:block">
                        <CornerDownLeft className="size-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <p aria-live="polite" className="px-4 pb-4 font-mono text-xs text-muted-foreground empty:hidden">
          {query.trim() && rows.length === 0 ? `${text.empty} “${query.trim()}”` : ""}
        </p>

        <div className="hidden items-center gap-4 border-t !border-solid px-4 py-2 font-mono text-[11px] text-muted-foreground sm:flex">
          <span className="flex items-center gap-1.5"><kbd className={kbd}>↑</kbd><kbd className={kbd}>↓</kbd> {text.move}</span>
          <span className="flex items-center gap-1.5"><kbd className={kbd}>↵</kbd> {text.open}</span>
          <span className="flex items-center gap-1.5"><kbd className={kbd}>esc</kbd> {text.close}</span>
        </div>
      </dialog>
    </>
  );
}
