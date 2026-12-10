import { ArrowSquareOut, Notebook } from "@phosphor-icons/react";
import { publicNotebookGroups } from "@/data/public-notebooks";

const notebookCount = publicNotebookGroups.reduce((total, group) => total + group.notebooks.length, 0);

export function PublicNotebookShowcase() {
  return (
    <section
      id="notebooklm"
      aria-labelledby="notebooklm-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 border-t border-tint/10 px-6 py-16 md:px-12 md:py-24"
    >
      <div className="relative overflow-hidden rounded-2xl border border-tint/10 bg-panel px-5 py-7 sm:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.16),transparent_65%)]" />
        <div className="relative max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-tint/10 bg-tint/[0.05] px-3 py-1 text-xs font-semibold text-copy">
            <Notebook size={16} aria-hidden="true" />
            {notebookCount} public notebooks
          </div>
          <h2 id="notebooklm-heading" className="font-display text-3xl font-bold tracking-tight text-heading md:text-4xl">
            NotebookLM Showcase
          </h2>
          <p className="text-sm font-medium leading-relaxed text-copy">
            Explore selected teaching notebooks for anatomy and physiology, nursing, and AI in education.
            Open any notebook in Google NotebookLM using a Google account.
          </p>
        </div>
      </div>
      <div className="mt-5 grid items-start gap-3 md:grid-cols-2">
        {publicNotebookGroups.map(({ category, intro, notebooks }) => (
          <details key={category} className="group rounded-xl border border-tint/10 bg-panel">
            <summary className="min-h-12 cursor-pointer rounded-xl px-4 py-4 text-sm font-semibold text-heading marker:text-muted hover:bg-tint/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current sm:px-5">
              <span className="ml-1">{category}</span>
              <span className="float-right ml-2 rounded-full border border-tint/10 bg-tint/[0.05] px-2 py-0.5 text-xs font-semibold text-copy">
                {notebooks.length}
              </span>
              <span className="mt-1 block pl-4 text-xs font-normal leading-relaxed text-muted">{intro}</span>
            </summary>
            <ul className="divide-y divide-tint/10 border-t border-tint/10 px-4 sm:px-5">
              {notebooks.map(({ title, url }) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between gap-3 rounded-md px-2 py-2.5 text-sm text-copy hover:bg-tint/[0.05] hover:text-heading hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  >
                    <span>{title}</span>
                    <ArrowSquareOut size={16} className="shrink-0" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
