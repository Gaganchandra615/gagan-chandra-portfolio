import { GoldThreeBackground } from "@/components/GoldThreeBackground";
import { GsapAnimations } from "@/components/GsapAnimations";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutEducationSection } from "@/components/AboutEducationSection";
import { InterestsSection } from "@/components/InterestsSection";
import { CreativeWorldSection } from "@/components/CreativeWorldSection";
import { JourneySection } from "@/components/JourneySection";
import { SocialAndContactSection } from "@/components/SocialAndContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#060608] text-[#F5F2EB]">
      <GoldThreeBackground />
      <GsapAnimations />
      <Navbar />

      <main>
        <HeroSection />
        <AboutEducationSection />
        <InterestsSection />
        <CreativeWorldSection />
        <JourneySection />
        <SocialAndContactSection />
      </main>

      <Footer />
    </div>
  );
}
