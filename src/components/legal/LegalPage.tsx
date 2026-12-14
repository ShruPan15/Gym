import Link from "next/link";
import { FileWarning } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

/** Shared template for policy pages: hero, draft notice, contents and sections. */
export function LegalPage({
  name,
  title,
  accent,
  intro,
  sections,
  related,
}: {
  name: string;
  title: string;
  accent?: string;
  intro: string;
  sections: LegalSection[];
  related: { label: string; href: string }[];
}) {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: name }]} eyebrow="Policies" title={title} accent={accent} intro={intro} />
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-muted">On this page</p>
              <ol className="mt-3 space-y-1 border-l border-navy/10">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[15px] text-charcoal/80 hover:border-orange hover:text-navy">
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm font-semibold text-muted">Related</p>
              <ul className="mt-3 space-y-2 text-[15px]">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="font-medium text-navy underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-600">{r.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="lg:col-span-8 lg:col-start-5">
            <div role="note" className="flex items-start gap-3 rounded-xl border border-dashed border-orange/70 bg-orange-50 p-5 text-[15px] text-navy">
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" aria-hidden />
              <p>
                <strong>Draft for review.</strong> This is a demonstration policy written for the website preview. It must be reviewed and approved by
                Iron Harbor Fitness and its legal advisers before launch. Items in [brackets] are placeholders. Last updated: [date to be confirmed].
              </p>
            </div>
            <div className="mt-10 space-y-12">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                  <h2 id={`${s.id}-h`} className="display text-3xl text-navy sm:text-4xl">
                    <span className="text-orange-500">{i + 1}.</span> {s.title}
                  </h2>
                  <div className="legal mt-4 space-y-4 text-[16px] leading-relaxed text-charcoal/85">{s.body}</div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
