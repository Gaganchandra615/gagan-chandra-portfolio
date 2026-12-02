import { PROFILE, SITE_URL } from "@/data/profile";

export function JsonLd() {
  const sameAs = [
    PROFILE.socials.instagram,
    PROFILE.socials.linkedin,
    ...(PROFILE.socials.youtube ? [PROFILE.socials.youtube] : []),
  ];

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.portraitUrl}`,
    description: PROFILE.about,
    jobTitle: PROFILE.education.degree,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.college,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.college,
    },
    homeLocation: {
      "@type": "Place",
      name: PROFILE.location,
    },
    knowsAbout: [
      "Coding",
      "Photography",
      "Filmmaking",
      "Video Editing",
      "Content Creation",
      "Technology",
      "Creative Digital Experiences",
    ],
    sameAs,
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: PROFILE.title,
    description: PROFILE.metaDescription,
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
    </>
  );
}
