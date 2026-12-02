"use client";

import {
  Camera,
  Code2,
  Compass,
  Cpu,
  Film,
  Layers,
  Scissors,
  Sparkles,
} from "lucide-react";
import { PROFILE, type InterestItem } from "@/data/profile";

const ICON_MAP: Record<InterestItem["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  camera: Camera,
  cpu: Cpu,
  film: Film,
  scissors: Scissors,
  sparkles: Sparkles,
  compass: Compass,
  layers: Layers,
};

export function InterestsSection() {
  return (
    <section id="interests" className="relative z-10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              02 / Passions &amp; Craft
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.08em] text-[#F5F2EB] uppercase sm:text-4xl">
              My <span className="text-gold-gradient">Interests</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6A298]">
            Where engineering curiosity meets visual storytelling, motion, and
            exploration.
          </p>
        </div>

        <div className="reveal-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.interests.map((interest) => {
            const Icon = ICON_MAP[interest.icon];
            return (
              <article
                key={interest.id}
                className="reveal-card luxury-card group relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#D4AF37]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0D] text-[#D4AF37] transition-all duration-300 group-hover:scale-105 group-hover:border-[#F3D778] group-hover:text-[#F3D778]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#A6A298]/70 uppercase">
                    {interest.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-lg font-medium tracking-[0.06em] text-[#F5F2EB] transition-colors group-hover:text-[#F3D778]">
                  {interest.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A6A298]">
                  {interest.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
