import { Dumbbell, HeartHandshake, Medal, Zap, Check } from "lucide-react";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const values = [
  {
    icon: Dumbbell,
    title: "State-of-the-Art Equipment",
    body: "Racks, platforms, free weights and cardio kit, maintained and ready when you are.",
  },
  {
    icon: Medal,
    title: "Expert Trainers",
    body: "Coaches who meet you at your level and help you progress safely and with confidence.",
  },
  {
    icon: Zap,
    title: "Energizing Group Classes",
    body: "From HIIT to yoga — structured sessions that make showing up the easy part.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Community",
    body: "First session or five-hundredth, you'll train alongside people who cheer you on.",
  },
];

export function ValueProps() {
  return (
    <section aria-labelledby="why-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading index="01" eyebrow="Why Iron Harbor" title={<span id="why-title">Train with</span>} accent="purpose." />
          <p className="max-w-sm text-lg leading-relaxed text-muted lg:pb-3">
            Everything you need to get stronger — and nothing that makes you feel out of place.
          </p>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <li key={v.title} className="group relative bg-white p-7 transition-colors duration-500 hover:bg-navy sm:p-8">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-50 text-orange-600 transition-colors duration-500 group-hover:bg-orange group-hover:text-navy">
                  <v.icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden />
                </span>
              </div>
              <h3 className="mt-14 text-lg font-semibold tracking-tight text-navy transition-colors group-hover:text-white">{v.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/65">{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Welcome() {
  return (
    <section aria-labelledby="welcome-title" className="overflow-hidden bg-off-white py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <ArtFrame
            variant="ember"
            note="Coach guiding a beginner on the strength floor"
            src="/images/welcome-coach.webp"
            alt="A coach guiding a beginner through a kettlebell squat"
            className="aspect-[4/5] w-[86%] rounded-[var(--radius-card)]"
          />
          <ArtFrame
            variant="tide"
            note="Community high-five"
            src="/images/welcome-community.webp"
            alt="Two members high-fiving after a class"
            notePos="bl"
            className="absolute -bottom-10 right-0 aspect-square w-[46%] rounded-[var(--radius-card)] ring-8 ring-off-white"
          />
          <div className="absolute bottom-6 left-6 hidden rounded-xl bg-white/95 p-4 shadow-xl sm:block">
            <p className="eyebrow text-muted">Your first visit</p>
            <p className="mt-1 font-semibold text-navy">Guided onboarding, every level</p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeading
            index="02"
            eyebrow="Welcome to Iron Harbor"
            title={<span id="welcome-title">More than a gym.</span>}
            accent="Your stronger tomorrow."
          />
          <p className="mt-7 text-lg leading-relaxed text-charcoal/80">
            At Iron Harbor Fitness, we believe strength is built through consistency, confidence and community.
            Our goal is to create a welcoming environment where everyone has the opportunity to become their
            strongest self.
          </p>
          <ul className="mt-8 space-y-3.5">
            {["Beginner-friendly from day one", "Coaching on every training floor", "A community that keeps you showing up"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px] font-medium text-navy">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-orange">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" variant="ghost" size="lg" arrow className="mt-10">
            Learn More About Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
