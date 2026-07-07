import HeroSlider from "@/components/HeroSlider";
import ServicesSection from "@/components/ServicesSection";
import VerseBanner from "@/components/VerseBanner";
import NewsSection from "@/components/NewsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PartnersSection from "@/components/PartnersSection";
import MapSection from "@/components/MapSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <VerseBanner />
      <NewsSection />
      <AchievementsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <PartnersSection />
      <MapSection />
    </>
  );
}
