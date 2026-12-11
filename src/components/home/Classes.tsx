"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ClassCard } from "@/components/classes/ClassCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { classTypes } from "@/config/data";

const filters = ["All", "Strength", "Cardio", "Mind & Body", "Combat"] as const;

export function Classes() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [progress, setProgress] = useState(0);
  const track = useRef<HTMLUListElement>(null);
  const list = filter === "All" ? classTypes : classTypes.filter((c) => c.category === filter);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  };

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    onScroll();
  }, [filter]);

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="classes-title" className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Explore our classes"
            title={<span id="classes-title">Find your</span>}
            accent="rhythm."
            intro="Coached group sessions for every goal and every level. Pick one, book a spot, show up."
          />
          <div role="group" aria-label="Filter classes" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={clsx(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition",
                  filter === f ? "bg-orange text-navy" : "bg-white/[0.07] text-white/75 hover:bg-white/15 hover:text-white",
                )}
              >
                {filter === f && <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden />}
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={onScroll}
        className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "max(1.25rem, calc((100vw - 1320px) / 2 + 3rem))", scrollPaddingInline: "max(1.25rem, calc((100vw - 1320px) / 2 + 3rem))" }}
      >
        {list.map((c) => (
          <li key={c.slug} className="w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[340px]">
            <ClassCard c={c} />
          </li>
        ))}
      </ul>

      <div className="container-x mt-10 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-white/15" aria-hidden>
          <div className="absolute left-0 top-0 h-px bg-orange transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous classes" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-orange hover:text-orange">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next classes" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-orange hover:text-orange">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="hidden sm:block">
          <ButtonLink href="/schedule" variant="secondary" arrow>
            View Full Schedule
          </ButtonLink>
        </div>
      </div>
      <div className="container-x mt-6 sm:hidden">
        <ButtonLink href="/schedule" variant="secondary" arrow className="w-full">View Full Schedule</ButtonLink>
      </div>
    </section>
  );
}
