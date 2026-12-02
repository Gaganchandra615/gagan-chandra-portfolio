"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapAnimations() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero entrance animation
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Section headers and blocks
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Staggered card groups
      gsap.utils.toArray<HTMLElement>(".reveal-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(".reveal-card");
        if (!cards.length) return;
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: grid,
            start: "top 84%",
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
