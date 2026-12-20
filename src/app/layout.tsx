import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { PROFILE, SITE_URL } from "@/data/profile";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PROFILE.title,
  description: PROFILE.metaDescription,
  keywords: [
    "Chebolu Gagan Chandra",
    "Gagan Chandra",
    "CHEBOLU GAGAN CHANDRA",
    "Gagan Chandra MVGR",
    "MVGR College of Engineering",
    "B.Tech Student Andhra Pradesh",
    "Chebolu Gagan Chandra Portfolio",
    "Photography",
    "Filmmaking",
    "Video Editing",
    "Content Creation",
    "Creative Digital Experiences",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: SITE_URL,
    title: PROFILE.title,
    description: PROFILE.metaDescription,
    siteName: PROFILE.name,
    firstName: "Gagan",
    lastName: "Chandra",
    images: [
      {
        url: PROFILE.portraitUrl,
        alt: `${PROFILE.name} — ${PROFILE.education.college}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PROFILE.title,
    description: PROFILE.metaDescription,
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#060608] text-[#F5F2EB] antialiased selection:bg-[#D4AF37]/30 selection:text-[#F8E7A6]">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
