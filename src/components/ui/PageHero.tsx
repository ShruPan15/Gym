import Link from "next/link";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import { responsive } from "@/lib/responsive";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={clsx("flex flex-wrap items-center gap-1.5 text-[13px]", tone === "dark" ? "text-white/60" : "text-muted")}>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className={clsx("transition-colors", tone === "dark" ? "hover:text-white" : "hover:text-navy")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-white" : "text-navy"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inner-page hero: dark band with an optional full-bleed photo,
 * breadcrumbs, a condensed display title and an intro.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  accent,
  intro,
  image,
  imagePosition = "center",
  children,
  className,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imagePosition?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={clsx("grain relative isolate overflow-hidden bg-navy-950 text-white", className)}>
      {image ? (
        <div aria-hidden className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...responsive(image)} sizes="100vw" alt="" fetchPriority="high" className="h-full w-full object-cover" style={{ objectPosition: imagePosition }} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,14,26,.95)_0%,rgba(6,14,26,.82)_40%,rgba(6,14,26,.35)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950 to-transparent" />
        </div>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[520px] w-[720px] rounded-full bg-orange/25 blur-3xl" />
          <div className="streaks absolute inset-0 opacity-50 [mask-image:linear-gradient(90deg,transparent_40%,black)]" />
        </div>
      )}
      <div className={clsx("container-x relative pb-16 pt-32 sm:pb-20 sm:pt-36", image && "lg:pb-28")}>
        <Breadcrumbs items={crumbs} />
        {eyebrow && (
          <p className="eyebrow mt-10 flex items-center gap-2 text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h1 className={clsx("display max-w-4xl text-[clamp(52px,8vw,124px)]", eyebrow ? "mt-4" : "mt-10")}>
          {title} {accent && <span className="text-orange">{accent}</span>}
        </h1>
        {intro && <div className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{intro}</div>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
