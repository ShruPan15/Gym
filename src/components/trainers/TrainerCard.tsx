import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import type { Trainer } from "@/config/data";

/** Portrait card with an overlay name panel that turns orange on hover/focus. */
export function TrainerCard({ trainer: t }: { trainer: Trainer }) {
  return (
    <article className="group relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] ring-1 ring-white/10">
      <ArtFrame
        variant={t.art}
        note={t.photo}
        src={t.image}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        alt={`${t.name}, ${t.specialty} coach (sample profile)`}
        className="absolute inset-0"
        imgClassName="object-top grayscale-[60%] group-hover:grayscale-0 group-focus-within:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/20 to-transparent" />
      <div className="absolute inset-x-3 bottom-3 z-10 rounded-[10px] p-4 text-white transition-colors duration-500 group-hover:bg-orange group-focus-within:bg-orange">
        <h3 className="display text-[30px] transition-colors group-hover:text-navy group-focus-within:text-navy">{t.name}</h3>
        <p className="text-sm font-semibold text-orange transition-colors group-hover:text-navy group-focus-within:text-navy">{t.specialty}</p>
        <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-sm text-navy/80">{t.intro}</p>
          </div>
        </div>
        <Link
          href={`/trainers/${t.slug}`}
          className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-white/80 after:absolute after:inset-0 group-hover:text-navy group-focus-within:text-navy"
        >
          View Profile <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
