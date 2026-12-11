"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { Search, X } from "lucide-react";
import { Faq } from "@/components/ui/Faq";
import { faqGroups } from "@/config/faqs";

/** Searchable, grouped FAQ list. */
export function FaqBrowser() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("");
  const term = q.trim().toLowerCase();
  const groups = useMemo(
    () =>
      faqGroups
        .filter((g) => !group || g.id === group)
        .map((g) => ({ ...g, items: g.items.filter((f) => !term || `${f.q} ${f.a}`.toLowerCase().includes(term)) }))
        .filter((g) => g.items.length),
    [term, group],
  );
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <label className="relative block">
            <span className="sr-only">Search questions</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search questions"
              className="h-12 w-full rounded-full border border-navy/15 bg-white pl-11 pr-10 text-[16px] text-navy placeholder:text-muted/70 focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/20"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-off-white">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div role="group" aria-label="Topics" className="mt-5 flex flex-wrap gap-2 lg:flex-col">
            {[{ id: "", title: "All topics" }, ...faqGroups].map((g) => (
              <button
                key={g.id || "all"}
                type="button"
                aria-pressed={group === g.id}
                onClick={() => setGroup(g.id)}
                className={clsx("rounded-full px-4 py-2 text-left text-sm font-medium transition lg:rounded-xl", group === g.id ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/10 hover:ring-navy/40")}
              >
                {g.title}
              </button>
            ))}
          </div>
        </div>
      </aside>
      <div className="lg:col-span-9">
        <p className="sr-only" aria-live="polite">{total} questions shown</p>
        {groups.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-white p-10 text-center">
            <p className="text-lg font-semibold text-navy">No questions match &ldquo;{q}&rdquo;.</p>
            <p className="mt-1 text-muted">Try another word, or contact us and we&apos;ll help.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map((g) => (
              <section key={g.id} aria-labelledby={`faq-${g.id}`}>
                <h2 id={`faq-${g.id}`} className="display text-4xl text-navy">{g.title}</h2>
                <Faq items={g.items} className="mt-4" />
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
