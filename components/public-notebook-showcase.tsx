"use client";

import { useState } from "react";
import { ArrowSquareOut, Notebook } from "@phosphor-icons/react";
import { publicNotebookGroups } from "@/data/public-notebooks";

const normalize = (value: string) =>
  value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
const total = publicNotebookGroups.reduce((n, group) => n + group.sections.reduce((sum, section) => sum + section.notebooks.length, 0), 0);

export function PublicNotebookShowcase() {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const filtering = terms.length > 0;
  const groups = publicNotebookGroups
    .filter(({ category }) => !categoryFilter || categoryFilter === category)
    .map(({ category, sections }) => {
      const shown = sections.map(({ name, notebooks }) => ({
        name,
        notebooks: filtering ? notebooks.filter(({ title }) => {
          const haystack = normalize(title + " " + category + " " + name);
          return terms.every((term) => haystack.includes(term));
        }) : notebooks,
      })).filter(({ notebooks }) => notebooks.length > 0);
      return { category, sections: shown, count: shown.reduce((n, section) => n + section.notebooks.length, 0) };
    }).filter(({ count }) => count > 0);
  const count = groups.reduce((n, group) => n + group.count, 0);
  const control = "mt-1 min-h-11 w-full rounded-md border border-tint/20 bg-panel px-3 text-sm text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

  return (
    <section id="notebooklm" aria-labelledby="notebooklm-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 border-t border-tint/10 px-6 py-16 md:px-12 md:py-24">
      <div className="rounded-2xl border border-tint/10 bg-panel px-5 py-7 sm:px-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-tint/10 bg-tint/[0.05] px-3 py-1 text-xs font-semibold text-copy">
            <Notebook size={16} aria-hidden="true" /> {total.toLocaleString("en-US")} notebook links
          </div>
          <h2 id="notebooklm-heading" className="font-display text-3xl font-bold tracking-tight text-heading md:text-4xl">NotebookLM Library</h2>
          <p className="text-sm font-medium leading-relaxed text-copy">
            Browse by subject or search the directory. Links open in Google NotebookLM. Sign in with Google; some notebooks require permission from their owner.
          </p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[2fr_1fr]">
          <label className="min-w-0 text-sm font-semibold text-heading">
            Search notebooks
            <input type="search" placeholder="Try histology, HESI, or AI workshops" value={query}
              onChange={(event) => setQuery(event.target.value)} className={control} />
          </label>
          <label className="min-w-0 text-sm font-semibold text-heading">
            Category
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className={control}>
              <option value="">All categories</option>
              {publicNotebookGroups.map(({ category }) => <option key={category}>{category}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-3 flex min-h-8 items-center justify-between gap-3">
          <p role="status" className="text-sm text-copy">{count.toLocaleString("en-US")} links shown</p>
          {(query || categoryFilter) && <button type="button" className="min-h-10 rounded-md px-2 text-sm font-semibold text-heading underline"
            onClick={() => { setQuery(""); setCategoryFilter(""); }}>Clear filters</button>}
        </div>
      </div>
      {groups.length === 0 && <p className="mt-4 rounded-xl border border-tint/10 bg-panel p-4 text-copy">No notebooks match those filters.</p>}
      <div className="mt-5 grid items-start gap-3 md:grid-cols-2">
        {groups.map(({ category, sections, count: categoryCount }) => (
          <details key={category} open={filtering || !!categoryFilter || undefined} className="rounded-xl border border-tint/10 bg-panel">
            <summary className="min-h-12 cursor-pointer rounded-xl px-4 py-4 text-sm font-semibold text-heading hover:bg-tint/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current sm:px-5">
              <span className="ml-1">{category}</span>
              <span className="ml-2 rounded-full bg-tint/[0.05] px-2 py-0.5 text-xs text-copy">{categoryCount}</span>
            </summary>
            <div className="space-y-2 px-3 pb-4 sm:px-5">
              {sections.map(({ name, notebooks }) => (
                <details key={name} open={filtering || undefined} className="rounded-lg border border-tint/10">
                  <summary className="min-h-11 cursor-pointer rounded-md px-3 py-3 text-sm font-medium text-heading hover:bg-tint/[0.05]">
                    <span className="ml-1">{name}</span>
                    <span className="ml-2 text-xs text-muted">({notebooks.length})</span>
                  </summary>
                  <ul className="divide-y divide-tint/10 border-t border-tint/10 px-2">
                    {notebooks.map(({ title, url }) => (
                      <li key={url}>
                        <a href={url} target="_blank" rel="noopener noreferrer"
                          className="flex min-h-11 items-center justify-between gap-3 rounded-md px-2 py-2.5 text-sm text-copy hover:bg-tint/[0.05] hover:text-heading hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">
                          <span className="min-w-0 break-words">{title}</span>
                          <ArrowSquareOut size={16} className="shrink-0" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
