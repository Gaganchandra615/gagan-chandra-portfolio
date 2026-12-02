import { Compass, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE, type JourneyItem } from "@/data/profile";

function JourneyIcon({ type }: { type: JourneyItem["type"] }) {
  switch (type) {
    case "education":
      return <GraduationCap className="h-4 w-4 text-[#060608]" />;
    case "creative":
      return <Sparkles className="h-4 w-4 text-[#060608]" />;
    case "milestone":
      return <Compass className="h-4 w-4 text-[#060608]" />;
  }
}

export function JourneySection() {
  return (
    <section id="journey" className="relative z-10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="reveal-section mb-14 max-w-2xl">
          <p className="font-mono-label text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
            04 / Timeline
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.08em] text-[#F5F2EB] uppercase sm:text-4xl">
            My <span className="text-gold-gradient">Journey</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A6A298]">
            An evolving record of learning, creative exploration, and upcoming
            milestones.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Gold Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-[1px] bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/40 to-transparent sm:left-[15px]"
          />

          <div className="reveal-grid space-y-8">
            {PROFILE.journey.map((item) => (
              <article
                key={item.id}
                className="reveal-card luxury-card relative rounded-2xl p-6 sm:p-8"
              >
                {/* Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[35px] flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F3D778] to-[#B68D2C] shadow-[0_0_20px_rgba(212,175,55,0.5)] sm:-left-[43px]"
                >
                  <JourneyIcon type={item.type} />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label rounded-full border border-[#D4AF37]/30 bg-[#0A0A0D] px-3 py-1 text-[11px] tracking-[0.18em] text-[#F3D778] uppercase">
                    {item.period}
                  </span>
                  <span className="text-xs text-[#A6A298]">
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-medium tracking-[0.04em] text-[#F5F2EB]">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm font-medium text-[#D4AF37]">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#A6A298] sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
