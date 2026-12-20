export interface InterestItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon:
    | "code"
    | "camera"
    | "cpu"
    | "film"
    | "scissors"
    | "sparkles"
    | "compass"
    | "layers";
}

export interface CreativeWorkItem {
  id: string;
  title: string;
  category: "Photography" | "Filmmaking" | "Video Editing" | "Coding & Digital";
  year: string;
  aspect: "portrait" | "landscape" | "square";
  description: string;
  /** Optional path to image in /public (e.g. "/creative/photo-1.jpg") */
  imageUrl?: string;
  /** Optional Instagram Reel shortcode for live embed playback */
  instagramShortcode?: string;
  /** Optional handle attribution (e.g. "@_gagan.films") */
  handle?: string;
  /** Optional external link to Instagram, YouTube, Vimeo, or GitHub */
  externalUrl?: string;
  tags: string[];
}

export interface JourneyItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  type: "education" | "creative" | "milestone";
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://gagan-chandra-portfolio.vercel.app";

export const PROFILE = {
  name: "Chebolu Gagan Chandra",
  aboutName: "CHEBOLU GAGAN CHANDRA",
  displayName: "CHEBOLU GAGAN CHANDRA",
  headline: "Student. Creator. Explorer.",
  title: "Chebolu Gagan Chandra | B.Tech Student at MVGR College of Engineering",
  metaDescription:
    "Official personal portfolio of Chebolu Gagan Chandra (Gagan Chandra), a B.Tech student at MVGR College of Engineering in Vizianagaram, Andhra Pradesh, India. Exploring coding, photography, filmmaking, video editing, and creative digital experiences.",
  education: {
    degree: "B.Tech Student (CIC · MVGR'30)",
    college: "MVGR College of Engineering",
    location: "Vizianagaram, Andhra Pradesh, India",
    focus: "B.Tech CIC · Engineering, Technology & Creative Digital Media",
  },
  location: "Vizianagaram, Andhra Pradesh, India",
  portraitUrl: "/images/gagan-chandra-portrait.jpg",
  instagramBio: "🎓 B.TECH CIC | MVGR'30 VZM · ~ 7/08 🥂",
  about:
    "I'm Chebolu Gagan Chandra, a B.Tech student at MVGR College of Engineering with a strong interest in technology and creativity. I enjoy exploring coding, photography, filmmaking, video editing and content creation. I love learning new things, experimenting with ideas, capturing moments and turning creativity into meaningful digital experiences.",
  // Optional email — configure via NEXT_PUBLIC_CONTACT_EMAIL or replace empty string when ready.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  // Optional WhatsApp number with country code, digits only (e.g. "919876543210")
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  socials: {
    instagram: "https://www.instagram.com/_mr.perfect_gagan/",
    linkedin: "https://www.linkedin.com/in/gagan-chandra-15214b450/",
    // Optional YouTube URL — leave empty until a real channel is added.
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  },
  interests: [
    {
      id: "coding",
      title: "Coding",
      subtitle: "Logic & Architecture",
      description:
        "Building responsive web experiences, experimenting with modern frameworks, and turning ideas into clean, functional software.",
      icon: "code",
    },
    {
      id: "photography",
      title: "Photography",
      subtitle: "Light & Composition",
      description:
        "Capturing candid moments, architectural symmetry, and atmospheric golden-hour frames through a thoughtful lens.",
      icon: "camera",
    },
    {
      id: "filmmaking",
      title: "Filmmaking",
      subtitle: "Visual Storytelling",
      description:
        "Crafting cinematic narratives, framing motion with intention, and exploring mood, pacing, and visual direction.",
      icon: "film",
    },
    {
      id: "video-editing",
      title: "Video Editing",
      subtitle: "Rhythm & Color",
      description:
        "Shaping raw footage into cohesive stories through precision cuts, sound design, transitions, and color grading.",
      icon: "scissors",
    },
    {
      id: "content-creation",
      title: "Content Creation",
      subtitle: "Digital Expression",
      description:
        "Designing engaging visual stories and digital formats that connect creativity, curiosity, and modern culture.",
      icon: "sparkles",
    },
    {
      id: "technology",
      title: "Technology",
      subtitle: "Systems & Innovation",
      description:
        "Staying curious about emerging tools, interactive 3D web graphics, AI workflows, and the future of digital craft.",
      icon: "cpu",
    },
    {
      id: "travel",
      title: "Travel",
      subtitle: "Perspectives & Places",
      description:
        "Exploring new landscapes, cultures, and routes that inspire fresh visual perspectives and creative energy.",
      icon: "compass",
    },
    {
      id: "creative-digital",
      title: "Creative Digital Experiences",
      subtitle: "Interactive Craft",
      description:
        "Blending code, motion, and visual aesthetics to build memorable, interactive spaces on the web.",
      icon: "layers",
    },
  ] as InterestItem[],
  creativeWorks: [
    {
      id: "reel-vizianagaram-festival",
      title: "Sri Pydithalli Ammavaru Festival — Vizianagaram",
      category: "Filmmaking",
      year: "Oct 2026",
      aspect: "portrait",
      handle: "@_mr.perfect_gagan",
      instagramShortcode: "DfAA4vATaeq",
      externalUrl: "https://www.instagram.com/_mr.perfect_gagan/reel/DfAA4vATaeq/",
      description:
        "Vizianagaram — where faith becomes a celebration. Capturing the energy, devotion, and streets of the Sri Pydithalli Ammavaru festival.",
      tags: ["Vizianagaram", "Festival Film", "Culture"],
    },
    {
      id: "reel-kedarnath-2026",
      title: "Kedarnath — 2026 Journey",
      category: "Filmmaking",
      year: "Nov 2026",
      aspect: "portrait",
      handle: "@_mr.perfect_gagan",
      instagramShortcode: "DgARIZOAfyW",
      externalUrl: "https://www.instagram.com/_mr.perfect_gagan/reel/DgARIZOAfyW/",
      description:
        "\"One of the best things that happened this year — 2026 will never be forgotten.\" Travel reel from Kedarnath, Uttarakhand.",
      tags: ["Kedarnath", "Travel Reel", "Uttarakhand"],
    },
    {
      id: "reel-one-moon",
      title: "One Moon, Different Stories",
      category: "Photography",
      year: "Nov 2026",
      aspect: "portrait",
      handle: "@_gagan.films",
      instagramShortcode: "DgSSO3oB-9w",
      externalUrl: "https://www.instagram.com/_gagan.films/reel/DgSSO3oB-9w/",
      description:
        "\"One Moon, but a different story in every eye.\" Night sky & lunar visual study captured and graded with @_gagan.films.",
      tags: ["Night Sky", "Moon Study", "Visuals"],
    },
    {
      id: "reel-diwali-lights",
      title: "Diwali Sparklers & Night Lights",
      category: "Video Editing",
      year: "Nov 2026",
      aspect: "portrait",
      handle: "@_gagan.films",
      instagramShortcode: "DfcM6mqtcTI",
      externalUrl: "https://www.instagram.com/_gagan.films/reel/DfcM6mqtcTI/",
      description:
        "Festive sparklers, warm highlights, and rhythmic cuts edited to music for Diwali.",
      tags: ["Diwali", "Color & Rhythm", "Reel Edit"],
    },
    {
      id: "reel-ramayana-temple",
      title: "Temple & Ramayana Reflections",
      category: "Video Editing",
      year: "Nov 2026",
      aspect: "portrait",
      handle: "@_gagan.films",
      instagramShortcode: "DfZl8yYBPiW",
      externalUrl: "https://www.instagram.com/_gagan.films/reel/DfZl8yYBPiW/",
      description:
        "Devotional temple visuals paired with Chaganti Garu's Ramayana narration.",
      tags: ["Devotional", "Storytelling", "Audio Edit"],
    },
    {
      id: "reel-december-frames",
      title: "December Motion Cut",
      category: "Video Editing",
      year: "Nov 2026",
      aspect: "portrait",
      handle: "@_gagan.films",
      instagramShortcode: "DgU6dT-A4uy",
      externalUrl: "https://www.instagram.com/_gagan.films/reel/DgU6dT-A4uy/",
      description:
        "Late-November motion reel capturing dynamic movement and year-end energy.",
      tags: ["Motion Cut", "Reels", "@_gagan.films"],
    },
    {
      id: "work-digital-01",
      title: "3D Luxury Identity Portfolio",
      category: "Coding & Digital",
      year: "2026",
      aspect: "landscape",
      description:
        "Interactive Next.js, Three.js, and GSAP personal identity experience crafted with a black-and-gold aesthetic.",
      tags: ["Next.js", "Three.js", "GSAP"],
    },
  ] as CreativeWorkItem[],
  journey: [
    {
      id: "journey-mvgr",
      period: "Present",
      title: "B.Tech Student",
      organization: "MVGR College of Engineering",
      location: "Andhra Pradesh, India",
      description:
        "Pursuing a Bachelor of Technology degree while building a strong foundation in engineering, problem-solving, and modern software development.",
      type: "education",
    },
    {
      id: "journey-tech-craft",
      period: "Ongoing",
      title: "Coding & Creative Digital Experiences",
      organization: "Independent Exploration",
      location: "Andhra Pradesh, India",
      description:
        "Experimenting with web technologies, interactive 3D graphics, and motion design to turn technical ideas into expressive digital experiences.",
      type: "creative",
    },
    {
      id: "journey-visual-arts",
      period: "Ongoing",
      title: "Photography, Filmmaking & Video Editing",
      organization: "Personal Creative Practice",
      location: "India",
      description:
        "Learning visual storytelling through the camera lens—capturing moments, editing cinematic sequences, and refining content creation.",
      type: "creative",
    },
    {
      id: "journey-next",
      period: "Next Chapter",
      title: "Upcoming Projects & Milestones",
      organization: "Editable Timeline Slot",
      location: "Open Horizon",
      description:
        "This timeline is structured in src/data/profile.ts so new projects, collaborations, and milestones can be added anytime.",
      type: "milestone",
    },
  ] as JourneyItem[],
};
