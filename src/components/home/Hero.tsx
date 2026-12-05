import { asset } from "@/lib/asset";
import { ButtonLink } from "@/components/ui/Button";
import { classTypes, formatPrice, plans } from "@/config/data";

const from = formatPrice(Math.min(...plans.map((p) => p.priceCents)));

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      {/* Hero film (Higgsfield, Seedance 2.5) — muted, looping, poster for reduced motion */}
      <div aria-hidden className="grain absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/video/hero-poster.webp")} alt="" className="absolute inset-0 h-full w-full object-cover object-[70%_50%]" />
        <video
          className="absolute inset-0 h-full w-full object-cover object-[70%_50%] motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={asset("/video/hero-poster.webp")}
        >
          <source src={asset("/video/hero.webm")} type="video/webm" />
          <source src={asset("/video/hero.mp4")} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,14,26,.95)_0%,rgba(6,14,26,.8)_35%,rgba(6,14,26,.15)_70%,rgba(6,14,26,.35)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      <div className="container-x relative grid min-h-[100svh] grid-cols-1 items-center gap-12 pb-36 pt-32 lg:grid-cols-12 lg:pb-40 lg:pt-36">
        {/* Copy */}
        <div className="lg:col-span-7">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-orange/15 py-1.5 pl-1.5 pr-3.5 text-[13px] text-orange-300 ring-1 ring-orange/30">
            <span className="rounded-full bg-orange px-2 py-0.5 text-xs font-bold text-navy">New</span>
            Memberships from {from}/month
          </p>

          <h1 id="hero-title" className="display animate-rise mt-7 text-[clamp(60px,10.5vw,168px)] [animation-delay:80ms]">
            <span className="block">Built for</span>
            <span className="block">strength.</span>
            <span className="mt-3 block font-semibold italic text-white/90 [font-size:0.5em] [letter-spacing:0]">
              Designed for <span className="text-orange">you.</span>
            </span>
          </h1>

          <p className="animate-rise mt-7 max-w-md text-[17px] leading-relaxed text-white/70 [animation-delay:160ms]">
            Train with purpose, build confidence and become your strongest self at Iron Harbor Fitness.
          </p>

          <div className="animate-rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:240ms]">
            <ButtonLink href="/membership" size="lg" arrow>
              Join Now
            </ButtonLink>
            <ButtonLink href="/classes" size="lg" variant="secondary">
              Explore Classes
            </ButtonLink>
          </div>
        </div>

      </div>

      {/* Discipline rail (reference: timeline of pillars) */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-x pb-8">
          <ul className="relative flex justify-between gap-6 overflow-x-auto pt-6 text-[13px] text-white/70 [scrollbar-width:none] sm:text-sm">
            <li aria-hidden className="pointer-events-none absolute inset-x-0 top-[5px] h-px bg-white/20" />
            {classTypes.map((c) => (
              <li key={c.slug} className="relative shrink-0">
                <span aria-hidden className="absolute -top-[23px] left-0 h-2.5 w-2.5 rounded-full border-2 border-orange bg-navy-950" />
                {c.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const words = ["Show up", "Get stronger", "Train with purpose", "Your fitness. Your pace", "Stronger every day", "Fuel your fitness"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden bg-orange py-4 text-navy" aria-hidden>
      <div className="animate-marquee flex w-max items-center gap-8">
        {row.map((w, i) => (
          <span key={i} className="display flex items-center gap-8 text-3xl font-bold sm:text-4xl">
            {w}
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
