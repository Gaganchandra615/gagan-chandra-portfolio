import { PROFILE } from "@/data/profile";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative z-10 border-t border-[#D4AF37]/15 bg-[#050507]/90 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-sm tracking-[0.2em] text-[#F3D778] uppercase">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#A6A298]">
            {PROFILE.education.degree} at {PROFILE.education.college} ·{" "}
            {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#A6A298]">
          <a
            href={PROFILE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer me"
            className="transition-colors hover:text-[#F3D778]"
          >
            Instagram
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer me"
            className="transition-colors hover:text-[#F3D778]"
          >
            LinkedIn
          </a>
          <span>&copy; {year} {PROFILE.name}</span>
        </div>
      </div>
    </footer>
  );
}
