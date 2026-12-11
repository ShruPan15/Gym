import type { Metadata } from "next";
import { Clock, Coffee, Dumbbell, HeartHandshake, Lock, Medal, MessageCircle, Sparkles, Users, Waves, Zap, Smartphone } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Facilities } from "@/components/home/FacilitiesShop";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Iron Harbor Fitness is a welcoming, community-driven gym where strength is built through consistency, confidence and community.",
};

const values = [
  { icon: Medal, title: "Strength with purpose", body: "We train for life outside the gym, not just for the mirror." },
  { icon: HeartHandshake, title: "Everyone belongs", body: "Every age, body and background. No egos, no judgement." },
  { icon: Sparkles, title: "Coaching first", body: "Good technique and a clear plan beat guesswork every time." },
  { icon: Users, title: "Community-driven", body: "We show up for each other, and that keeps us showing up." },
  { icon: Zap, title: "Progress over perfection", body: "Small wins, stacked week after week, become big results." },
  { icon: MessageCircle, title: "Honest and clear", body: "Simple pricing, straight answers and no pressure." },
];

const philosophy = [
  { title: "Consistency beats intensity", body: "The best programme is the one you'll still be doing in six months. We help you build habits that last." },
  { title: "Technique before load", body: "We teach you to move well first. Strength built on solid foundations keeps you training, not injured." },
  { title: "Everyone starts somewhere", body: "Your first session is as important to us as your five-hundredth. Every class has options for every level." },
];

const amenities = [
  { icon: Dumbbell, label: "Free weights, racks and platforms" },
  { icon: Waves, label: "Cardio deck with treadmills, rowers and bikes" },
  { icon: Zap, label: "Functional zone with turf, sleds and ropes" },
  { icon: Users, label: "Group fitness studio" },
  { icon: Lock, label: "Locker rooms and showers" },
  { icon: Coffee, label: "Protein and recovery bar" },
  { icon: Medal, label: "Coaches on the training floor" },
  { icon: Smartphone, label: "Online class booking and member dashboard" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About Iron Harbor"
        title="Strength, built"
        accent="together."
        intro="At Iron Harbor Fitness, we believe strength is built through consistency, confidence and community. Our goal is to create a welcoming environment where everyone has the opportunity to become their strongest self."
        image="/images/about-hero.webp"
        imagePosition="60% 50%"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/membership" size="lg" arrow>Join Now</ButtonLink>
          <ButtonLink href="/classes" size="lg" variant="secondary">Explore Classes</ButtonLink>
        </div>
      </PageHero>

      {/* Our story */}
      <section aria-labelledby="story-title" className="bg-white py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our story" title={<span id="story-title">More than</span>} accent="a gym." />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-charcoal/85 lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p className="text-2xl font-medium leading-snug text-navy">
              Iron Harbor was created for people who want to get stronger without feeling out of place.
            </p>
            <p>
              Too many gyms feel built for people who are already fit. We wanted the opposite: a place with serious
              equipment and expert coaching, where a first-timer and a seasoned lifter train side by side and both
              feel at home.
            </p>
            <p>
              A harbor is somewhere you return to, a safe place to start from before heading out further. That's what we
              want this gym to be for every member.
            </p>
            <p className="rounded-lg border border-dashed border-navy/20 bg-off-white px-4 py-3 text-[15px] text-muted">
              [Founder story, opening date and location details to be added once confirmed by Iron Harbor Fitness.]
            </p>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section aria-label="Mission and vision" className="bg-off-white pb-24 sm:pb-32">
        <div className="container-x grid gap-5 pt-24 sm:pt-32 md:grid-cols-2">
          <article className="grain relative overflow-hidden rounded-[var(--radius-card)] bg-navy p-10 text-white sm:p-14">
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange/30 blur-3xl" />
            <p className="eyebrow relative text-orange">Our mission</p>
            <p className="display relative mt-5 text-[40px] sm:text-5xl">
              Help every member become their strongest self.
            </p>
            <p className="relative mt-6 max-w-md text-white/70">
              Through expert coaching, great equipment and a community that keeps you coming back.
            </p>
          </article>
          <article className="relative overflow-hidden rounded-[var(--radius-card)] border border-navy/10 bg-white p-10 sm:p-14">
            <p className="eyebrow text-orange-600">Our vision</p>
            <p className="display mt-5 text-[40px] text-navy sm:text-5xl">
              A gym where nobody feels like an outsider.
            </p>
            <p className="mt-6 max-w-md text-charcoal/75">
              Where beginners are welcomed, experienced athletes are challenged, and everyone leaves a little stronger
              than they arrived.
            </p>
          </article>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="bg-navy-950 py-24 text-white sm:py-32">
        <div className="container-x">
          <SectionHeading tone="dark" eyebrow="Fitness philosophy" title={<span id="philosophy-title">How we</span>} accent="train." />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/10 lg:grid-cols-3">
            {philosophy.map((p) => (
              <li key={p.title} className="bg-navy-950 p-8 sm:p-10">
                <span aria-hidden className="block h-1 w-10 rounded-full bg-orange" />
                <h3 className="display mt-8 text-[38px]">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-white py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Core values" title={<span id="values-title">What we</span>} accent="stand for." />
            <p className="max-w-sm text-lg leading-relaxed text-muted lg:pb-3">
              Six ideas that shape how we coach, how we welcome people and how we run the gym.
            </p>
          </div>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="group bg-white p-8 transition-colors duration-500 hover:bg-navy">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-50 text-orange-600 transition-colors duration-500 group-hover:bg-orange group-hover:text-navy">
                  <v.icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-10 text-lg font-semibold text-navy transition-colors group-hover:text-white">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/65">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Facilities (shared with Home) */}
      <Facilities />

      {/* Amenities */}
      <section aria-labelledby="amenities-title" className="bg-off-white py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Gym amenities" title={<span id="amenities-title">Everything</span>} accent="you need." />
            <p className="mt-6 text-sm text-muted">Demonstration amenities shown. The final list will be confirmed by Iron Harbor Fitness.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {amenities.map((a) => (
              <li key={a.label} className="flex items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-navy/[0.06]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy text-orange">
                  <a.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="font-medium text-navy">{a.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Community */}
      <section aria-labelledby="community-title" className="overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <ArtFrame
            src="/images/about-community.webp"
            alt="Members laughing together on their mats after a class"
            className="aspect-[4/5] rounded-[var(--radius-card)] lg:col-span-5"
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading tone="dark" eyebrow="Community" title={<span id="community-title">Show up.</span>} accent="Get stronger." />
            <p className="mt-7 text-lg leading-relaxed text-white/75">
              The people next to you are a big part of why you keep coming back. Classes are small enough that coaches
              learn your name, and friendly enough that you'll soon know everyone else's.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Small, coached classes where nobody gets lost in the crowd",
                "Training partners at every level, from first-timers to competitors",
                "A floor where asking for help is normal, not awkward",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-white/85">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Opening hours */}
      <section aria-labelledby="hours-title" className="bg-white py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Opening hours" title={<span id="hours-title">Train on</span>} accent="your time." />
            <p className="mt-6 max-w-sm text-muted">Hours in [brackets] are placeholders until Iron Harbor Fitness confirms them.</p>
            <ButtonLink href="/contact" variant="ghost" arrow className="mt-8">Contact Us</ButtonLink>
          </div>
          <dl className="divide-y divide-navy/10 rounded-[var(--radius-card)] border border-navy/10 lg:col-span-6 lg:col-start-7">
            {site.hours.map((h) => (
              <div key={h.days} className="flex items-center justify-between gap-6 px-6 py-6 sm:px-8">
                <dt className="flex items-center gap-3 font-semibold text-navy">
                  <Clock className="h-5 w-5 text-orange-600" aria-hidden />
                  {h.days}
                </dt>
                <dd className="display text-2xl text-navy sm:text-3xl">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
