"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from "lucide-react";
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import { PROFILE } from "@/data/profile";

export function SocialAndContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const hasEmail = Boolean(PROFILE.email.trim());
  const hasYoutube = Boolean(PROFILE.socials.youtube.trim());
  const cleanWhatsapp = PROFILE.whatsappNumber.replace(/\D/g, "");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const lines = [
      `Hi Gagan, I visited your portfolio.`,
      `Name: ${name.trim()}`,
      ...(senderEmail.trim() ? [`Email: ${senderEmail.trim()}`] : []),
      `Message: ${message.trim()}`,
    ];
    const encodedText = encodeURIComponent(lines.join("\n"));
    const url = cleanWhatsapp
      ? `https://wa.me/${cleanWhatsapp}?text=${encodedText}`
      : `https://wa.me/?text=${encodedText}`;

    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative z-10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Social Profiles */}
        <div id="socials" className="reveal-section mb-16">
          <p className="font-mono-label text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
            05 / Connect
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.08em] text-[#F5F2EB] uppercase sm:text-4xl">
            Social <span className="text-gold-gradient">Profiles</span>
          </h2>

          <div className="reveal-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Instagram */}
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer me"
              className="reveal-card luxury-card group flex items-center justify-between rounded-2xl p-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0D] text-[#F3D778] transition-transform duration-300 group-hover:scale-105">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-medium tracking-[0.06em] text-[#F5F2EB] group-hover:text-[#F3D778]">
                    Instagram
                  </h3>
                  <p className="text-xs text-[#A6A298]">@_mr.perfect_gagan</p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              className="reveal-card luxury-card group flex items-center justify-between rounded-2xl p-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0D] text-[#F3D778] transition-transform duration-300 group-hover:scale-105">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-medium tracking-[0.06em] text-[#F5F2EB] group-hover:text-[#F3D778]">
                    LinkedIn
                  </h3>
                  <p className="text-xs text-[#A6A298]">Gagan Chandra</p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Optional YouTube — only active when configured */}
            {hasYoutube ? (
              <a
                href={PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer me"
                className="reveal-card luxury-card group flex items-center justify-between rounded-2xl p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0A0D] text-[#F3D778] transition-transform duration-300 group-hover:scale-105">
                    <YoutubeIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-medium tracking-[0.06em] text-[#F5F2EB] group-hover:text-[#F3D778]">
                      YouTube
                    </h3>
                    <p className="text-xs text-[#A6A298]">Films &amp; Edits</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <div className="reveal-card luxury-card flex items-center justify-between rounded-2xl border-dashed p-6 opacity-75">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#0A0A0D] text-[#A6A298]">
                    <YoutubeIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-medium tracking-[0.06em] text-[#F5F2EB]">
                      YouTube
                    </h3>
                    <p className="text-xs text-[#A6A298]">
                      Optional · Configurable later
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact Section */}
        <div className="reveal-section luxury-card grid gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              06 / Get in Touch
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.06em] text-[#F5F2EB] uppercase">
              Let&apos;s <span className="text-gold-gradient">Connect</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A6A298] sm:text-base">
              Open to conversations about technology, photography, filmmaking,
              video editing, and creative collaborations.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#D4AF37]/15 pt-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#F5F2EB] uppercase">
                    Email
                  </p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 inline-block text-sm text-[#F3D778] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-xs text-[#A6A298]">
                      Optional email field — configure{" "}
                      <code className="rounded bg-[#141418] px-1.5 py-0.5 text-[11px] text-[#F3D778]">
                        NEXT_PUBLIC_CONTACT_EMAIL
                      </code>{" "}
                      when ready.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#0A0A0D]/80 p-8 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#F3D778]" />
                <h3 className="mt-4 font-display text-xl text-[#F5F2EB]">
                  Opening WhatsApp
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#A6A298]">
                  Your note is pre-filled for WhatsApp. If it did not open
                  automatically, use the button below.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89F2D] to-[#F3D778] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#060608] uppercase"
                    >
                      Open WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setWhatsappUrl("");
                      setName("");
                      setSenderEmail("");
                      setMessage("");
                    }}
                    className="rounded-full border border-[#D4AF37]/35 px-5 py-2.5 text-xs tracking-[0.14em] text-[#F3D778] uppercase transition-colors hover:border-[#F3D778]"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#A6A298] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6D695F] transition-colors focus:border-[#F3D778] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#A6A298] uppercase"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6D695F] transition-colors focus:border-[#F3D778] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#A6A298] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Say hello or share an idea..."
                    className="w-full resize-none rounded-xl border border-[#D4AF37]/25 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#6D695F] transition-colors focus:border-[#F3D778] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C89F2D] via-[#F3D778] to-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#060608] uppercase shadow-[0_10px_30px_-10px_rgba(212,175,55,0.5)] transition-all duration-300 hover:scale-[1.02]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Note on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
