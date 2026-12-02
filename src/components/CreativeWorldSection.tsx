"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Camera,
  Code2,
  ExternalLink,
  Film,
  ImagePlus,
  Play,
  Scissors,
  X,
} from "lucide-react";
import { PROFILE, type CreativeWorkItem } from "@/data/profile";

const CATEGORIES = [
  "All",
  "Photography",
  "Filmmaking",
  "Video Editing",
  "Coding & Digital",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

function CategoryIcon({
  category,
}: {
  category: CreativeWorkItem["category"];
}) {
  switch (category) {
    case "Photography":
      return <Camera className="h-4 w-4 text-[#D4AF37]" />;
    case "Filmmaking":
      return <Film className="h-4 w-4 text-[#D4AF37]" />;
    case "Video Editing":
      return <Scissors className="h-4 w-4 text-[#D4AF37]" />;
    case "Coding & Digital":
      return <Code2 className="h-4 w-4 text-[#D4AF37]" />;
  }
}

export function CreativeWorldSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedWork, setSelectedWork] = useState<CreativeWorkItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedWork) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedWork(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedWork]);

  const filteredWorks =
    activeCategory === "All"
      ? PROFILE.creativeWorks
      : PROFILE.creativeWorks.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section id="creative-world" className="relative z-10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-label text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              03 / Visual Archive
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.08em] text-[#F5F2EB] uppercase sm:text-4xl">
              My Creative <span className="text-gold-gradient">World</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A6A298]">
              A curated space for photography, filmmaking reels, video edits,
              and interactive digital builds. New works can be added anytime via{" "}
              <code className="rounded bg-[#141418] px-1.5 py-0.5 text-xs text-[#F3D778]">
                src/data/profile.ts
              </code>
              .
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter creative works by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#C89F2D] to-[#F3D778] text-[#060608] shadow-[0_6px_22px_-6px_rgba(212,175,55,0.6)]"
                      : "border border-[#D4AF37]/25 bg-[#0D0D11]/80 text-[#A6A298] hover:border-[#D4AF37]/60 hover:text-[#F3D778]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="reveal-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              onClick={() => setSelectedWork(work)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedWork(work);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${work.title}`}
              className="reveal-card luxury-card group cursor-pointer overflow-hidden rounded-2xl focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
            >
              {/* Visual Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#D4AF37]/15 bg-[#0A0A0E]">
                {work.imageUrl ? (
                  <Image
                    src={work.imageUrl}
                    alt={work.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : work.instagramShortcode ? (
                  <div className="film-grain relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.18),transparent_70%)] transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-gradient-to-br from-[#F3D778]/20 to-[#0D0D11]/95 text-[#F3D778] shadow-[0_0_25px_rgba(212,175,55,0.25)] transition-transform duration-500 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </div>
                    <span className="font-mono-label relative z-10 mt-3 text-[10px] tracking-[0.22em] text-[#F3D778] uppercase">
                      Instagram Reel · {work.handle ?? "@_mr.perfect_gagan"}
                    </span>
                    <span className="relative z-10 mt-1 text-[11px] text-[#A6A298]">
                      Click to Watch
                    </span>
                  </div>
                ) : (
                  <div className="film-grain relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.14),transparent_70%)] transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0D0D11]/90 text-[#F3D778] transition-transform duration-500 group-hover:scale-110">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                    <span className="font-mono-label relative z-10 mt-3 text-[10px] tracking-[0.22em] text-[#D4AF37]/80 uppercase">
                      Gallery Slot · {work.category}
                    </span>
                  </div>
                )}

                <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#060608]/80 px-3 py-1 backdrop-blur-md">
                  <CategoryIcon category={work.category} />
                  <span className="text-[11px] font-medium text-[#F5F2EB]">
                    {work.category}
                  </span>
                </div>

                <span className="font-mono-label absolute top-3 right-3 rounded-full border border-white/10 bg-[#060608]/80 px-2.5 py-1 text-[10px] text-[#A6A298] backdrop-blur-md">
                  {work.year}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h3 className="font-display text-lg font-medium tracking-[0.05em] text-[#F5F2EB] transition-colors group-hover:text-[#F3D778]">
                  {work.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A6A298]">
                  {work.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#D4AF37]/15 bg-[#0A0A0D] px-2.5 py-1 text-[11px] text-[#A6A298]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="luxury-card relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Close modal"
              className="sticky top-0 float-right z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#0D0D11] text-[#F3D778] transition-colors hover:border-[#F3D778]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 pr-10 text-xs tracking-[0.18em] text-[#D4AF37] uppercase">
              <CategoryIcon category={selectedWork.category} />
              <span>
                {selectedWork.category} · {selectedWork.year}
              </span>
            </div>

            <h3
              id="lightbox-title"
              className="mt-3 font-display text-xl font-semibold text-[#F5F2EB] sm:text-2xl"
            >
              {selectedWork.title}
            </h3>

            {selectedWork.instagramShortcode && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#050507]">
                <iframe
                  src={`https://www.instagram.com/reel/${selectedWork.instagramShortcode}/embed/`}
                  title={selectedWork.title}
                  className="h-[360px] w-full border-0 sm:h-[440px]"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}

            {selectedWork.imageUrl && (
              <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20">
                <Image
                  src={selectedWork.imageUrl}
                  alt={selectedWork.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#E6E1D6] sm:text-base">
              {selectedWork.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedWork.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#D4AF37]/25 bg-[#0A0A0D] px-3 py-1 text-xs text-[#F3D778]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {selectedWork.externalUrl && (
              <a
                href={selectedWork.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89F2D] to-[#F3D778] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#060608] uppercase"
              >
                {selectedWork.instagramShortcode
                  ? "Watch on Instagram"
                  : "View Project"}{" "}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
