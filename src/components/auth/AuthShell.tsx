import { FlaskConical } from "lucide-react";
import { asset } from "@/lib/asset";

/** Two-panel layout for login, sign-up and password pages. */
export function AuthShell({
  title,
  intro,
  children,
  image = "/images/welcome-coach.webp",
  aside,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  image?: string;
  aside: { title: React.ReactNode; points: string[] };
}) {
  return (
    <section className="grain relative isolate min-h-[100svh] overflow-hidden bg-navy-950 pb-16 pt-28 sm:pt-32">
      <div aria-hidden className="absolute -left-40 top-20 -z-10 h-[520px] w-[640px] rounded-full bg-orange/20 blur-3xl" />
      <div className="container-x grid items-stretch gap-8 lg:grid-cols-12">
        <div className="rounded-[20px] bg-white p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] sm:p-10 lg:col-span-6 xl:col-span-5">
          <h1 className="display text-[44px] text-navy sm:text-[56px]">{title}</h1>
          {intro && <div className="mt-3 text-[16px] leading-relaxed text-muted">{intro}</div>}
          <div className="mt-8">{children}</div>
          <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-dashed border-navy/20 px-4 py-3 text-[13px] leading-relaxed text-muted">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden />
            <span>
              <strong className="font-semibold text-navy">Demo mode.</strong> Sign-in is simulated: accounts are stored only in this
              browser, with passwords saved as a one-way hash. Please don&apos;t reuse a real password.
            </span>
          </p>
        </div>

        <aside className="relative hidden overflow-hidden rounded-[20px] lg:col-span-6 lg:block xl:col-span-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-10 text-white xl:p-12">
            <p className="display text-5xl xl:text-6xl">{aside.title}</p>
            <ul className="mt-6 space-y-3">
              {aside.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/85">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-orange" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
