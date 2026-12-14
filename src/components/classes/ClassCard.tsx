import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Clock, Gauge } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { TierBadge } from "./ClassMeta";
import type { ClassType } from "@/config/data";

/** Tall image card used in the Home carousel and the Classes grid. */
export function ClassCard({ c, className, showTier = false }: { c: ClassType; className?: string; showTier?: boolean }) {
  return (
    <article className={clsx("group relative h-[480px] overflow-hidden rounded-[var(--radius-card)] text-white ring-1 ring-white/10", className)}>
      <ArtFrame variant={c.art} note={c.photo} src={c.image} alt={`${c.name} class`} sizes="(min-width: 640px) 400px, 85vw" notePos="tl" className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
      {showTier && <TierBadge tier={c.tier} className="absolute left-4 top-4 z-10" />}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6">
        <p className="eyebrow text-orange">{c.category}</p>
        <h3 className="display mt-2 text-[40px]">{c.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{c.blurb}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
          <dl className="flex gap-4 text-[13px] text-white/80">
            <div className="flex items-center gap-1.5">
              <dt><Clock className="h-3.5 w-3.5 text-orange" aria-label="Duration" /></dt>
              <dd>{c.durationMin} min</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt><Gauge className="h-3.5 w-3.5 text-orange" aria-label="Difficulty" /></dt>
              <dd>{c.difficulty}</dd>
            </div>
          </dl>
          <Link
            href={`/classes/${c.slug}`}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-white after:absolute after:inset-0 hover:text-orange"
          >
            View class <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
