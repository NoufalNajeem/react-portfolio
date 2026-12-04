import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import AmbientBackground from "@/components/layout/AmbientBackground";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AppsSection from "@/components/sections/AppsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex flex-col flex-1">
      <AmbientBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <ProjectsSection />
      <AppsSection />
      <ContactSection />
      {/* Next sections get added here, one at a time, built to the
          video/image reference and animation spec given for each. */}
      <WhatsAppButton />
    </main>
  );
}
