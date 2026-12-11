"use client";

import { useState } from "react";
import clsx from "clsx";
import { ClassCard } from "./ClassCard";
import { classCategories, classTypes, type ClassCategory } from "@/config/data";

type Filter = "All" | ClassCategory | "Beginner friendly";
const filters: Filter[] = ["All", ...classCategories, "Beginner friendly"];

/** Filterable grid of all class types. */
export function ClassGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = classTypes.filter((c) =>
    filter === "All"
      ? true
      : filter === "Beginner friendly"
        ? c.difficulty === "Beginner" || c.difficulty === "All Levels"
        : c.category === filter,
  );

  return (
    <>
      <div role="group" aria-label="Filter classes" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={clsx(
              "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition",
              filter === f ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/10 hover:ring-navy/40",
            )}
          >
            {filter === f && <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden />}
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} classes shown</p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <li key={c.slug}>
            <ClassCard c={c} showTier />
          </li>
        ))}
      </ul>
    </>
  );
}
