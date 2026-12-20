import Image from "next/image";
import { GraduationCap, MapPin, User } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function AboutEducationSection() {
  return (
    <section id="about" className="relative z-10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-14 max-w-2xl">
          <p className="font-mono-label text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
            01 / Identity &amp; Foundation
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.08em] text-[#F5F2EB] uppercase sm:text-4xl">
            About <span className="text-gold-gradient">Me</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* About Me Card */}
          <article className="reveal-section luxury-card rounded-2xl p-8 sm:p-10 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#0A0A0D] shadow-[0_0_24px_rgba(212,175,55,0.2)] sm:h-20 sm:w-20">
                <Image
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.name} — ${PROFILE.education.college}`}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#D4AF37]" />
                  <h3 className="font-display text-lg tracking-[0.12em] text-[#F5F2EB] uppercase sm:text-xl">
                    {PROFILE.aboutName}
                  </h3>
                </div>
                <p className="mt-1 text-xs tracking-[0.14em] text-[#A6A298] uppercase">
                  {PROFILE.headline}
                </p>
              </div>
            </div>

            <p className="text-base leading-[1.9] text-[#E6E1D6] sm:text-lg">
              {PROFILE.about}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#D4AF37]/15 pt-6">
              <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1.5 text-xs font-medium text-[#F3D778]">
                {PROFILE.instagramBio}
              </span>
              <span className="rounded-full border border-[#D4AF37]/25 bg-[#0A0A0D] px-3.5 py-1.5 text-xs text-[#F3D778]">
                Technology &amp; Creativity
              </span>
              <span className="rounded-full border border-[#D4AF37]/25 bg-[#0A0A0D] px-3.5 py-1.5 text-xs text-[#F3D778]">
                Visual Storytelling
              </span>
            </div>
          </article>

          {/* Education Card */}
          <article
            id="education"
            className="reveal-section luxury-card flex flex-col justify-between rounded-2xl p-8 sm:p-10 lg:col-span-5"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F3D778]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="font-mono-label rounded-full border border-[#D4AF37]/30 px-3 py-1 text-[11px] tracking-[0.18em] text-[#F3D778] uppercase">
                  Education
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-[0.06em] text-gold-gradient">
                {PROFILE.education.degree}
              </h3>

              <p className="mt-3 text-lg font-medium text-[#F5F2EB]">
                {PROFILE.education.college}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-[#A6A298]">
                <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{PROFILE.education.location}</span>
              </div>
            </div>

            <div className="mt-8 border-t border-[#D4AF37]/15 pt-6">
              <p className="font-mono-label text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
                Academic Focus
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A298]">
                {PROFILE.education.focus}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
