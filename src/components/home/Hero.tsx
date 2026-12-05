import { ArtFrame } from "@/components/ui/ArtFrame";
import { ButtonLink } from "@/components/ui/Button";
import { classTypes, formatPrice, plans } from "@/config/data";

const from = formatPrice(Math.min(...plans.map((p) => p.priceCents)));

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      {/* Kinetic energy field */}
      <div aria-hidden className="grain absolute inset-0 -z-10">
        <div
          className="animate-drift absolute -right-[10%] top-[-10%] h-[120%] w-[85%] blur-3xl"
          style={{
            background:
              "radial-gradient(45% 55% at 60% 45%, #ff6b00 0%, rgba(255,107,0,.75) 25%, rgba(255,107,0,.25) 55%, transparent 75%), radial-gradient(35% 40% at 30% 80%, #ff9a4d 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#060e1a_0%,rgba(6,14,26,.92)_30%,rgba(6,14,26,.35)_65%,rgba(6,14,26,.55)_100%)]" />
        <div className="streaks absolute inset-0 opacity-70 [mask-image:linear-gradient(90deg,transparent_35%,black_60%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      <div className="container-x relative grid min-h-[100svh] grid-cols-1 items-center gap-12 pb-36 pt-32 lg:grid-cols-12 lg:pb-40 lg:pt-36">
        {/* Copy */}
        <div className="lg:col-span-7">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-orange/15 py-1.5 pl-1.5 pr-3.5 text-[13px] text-orange-300 ring-1 ring-orange/30">
            <span className="rounded-full bg-orange px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-navy">New</span>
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

        {/* Fanned photo stack (reference: kinetic portrait cards) */}
        <div aria-hidden className="relative hidden h-[560px] lg:col-span-5 lg:block">
          <ArtFrame
            variant="flare"
            note="Boxer, side profile"
            notePos="bl"
            className="absolute left-0 top-16 h-[380px] w-[230px] -rotate-[8deg] rounded-[18px] shadow-2xl ring-1 ring-white/10"
          />
          <ArtFrame
            variant="dusk"
            note="Yoga, calm light"
            notePos="bl"
            className="absolute right-0 top-24 h-[380px] w-[230px] rotate-[7deg] rounded-[18px] shadow-2xl ring-1 ring-white/10"
          />
          <ArtFrame
            variant="ember"
            note="Hero: athlete mid-lift, motion blur"
            notePos="bl"
            className="absolute left-1/2 top-0 h-[460px] w-[290px] -translate-x-1/2 rounded-[20px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/15"
          >
            <div className="absolute inset-x-4 bottom-12 z-10">
              <p className="eyebrow text-white/70">Today · 6:00 AM</p>
              <p className="display mt-1 text-4xl">Morning Strength</p>
            </div>
          </ArtFrame>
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
