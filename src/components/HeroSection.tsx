import { ArrowDownRight, MapPin, Sparkles } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 pb-20"
    >
      {/* Subtle radial gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.11)_0%,rgba(212,175,55,0.02)_45%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#0D0D11]/80 px-4 py-1.5 backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#F3D778] uppercase">
            {PROFILE.location}
          </span>
        </div>

        <h1 className="hero-reveal font-display text-[2rem] leading-[1.15] font-semibold tracking-[0.1em] text-gold-gradient uppercase sm:text-5xl sm:tracking-[0.12em] md:text-6xl lg:text-[4.5rem] lg:leading-[1.08]">
          {PROFILE.displayName}
        </h1>

        <p className="hero-reveal mt-5 font-display text-lg tracking-[0.28em] text-[#F5F2EB]/90 uppercase sm:text-xl md:text-2xl">
          {PROFILE.headline}
        </p>

        <p className="hero-reveal mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[#A6A298] sm:text-lg">
          {PROFILE.education.degree} at{" "}
          <span className="font-medium text-[#F5F2EB]">
            {PROFILE.education.college}
          </span>
          . Exploring coding, photography, filmmaking, video editing, and
          creative digital experiences.
        </p>

        <div className="hero-reveal mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#creative-world"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C89F2D] via-[#F3D778] to-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#060608] uppercase shadow-[0_10px_35px_-10px_rgba(212,175,55,0.55)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_14px_40px_-8px_rgba(243,215,120,0.7)]"
          >
            <Sparkles className="h-4 w-4" />
            Explore My World
          </a>

          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0D0D11]/75 px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F5F2EB] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#F3D778] hover:text-[#F3D778]"
          >
            About Me
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </div>

        {/* Genuine Social Quick Links */}
        <div className="hero-reveal mt-10 flex items-center justify-center gap-4">
          <a
            href={PROFILE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="Gagan Chandra on Instagram"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#0D0D11]/70 px-4 py-2 text-xs text-[#A6A298] transition-all duration-300 hover:border-[#D4AF37]/60 hover:text-[#F3D778]"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Instagram</span>
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="Gagan Chandra on LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#0D0D11]/70 px-4 py-2 text-xs text-[#A6A298] transition-all duration-300 hover:border-[#D4AF37]/60 hover:text-[#F3D778]"
          >
            <LinkedinIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.28em] text-[#A6A298] uppercase transition-colors hover:text-[#F3D778]"
      >
        <span>Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </a>
    </section>
  );
}
