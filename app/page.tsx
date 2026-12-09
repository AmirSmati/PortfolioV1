import { HeroSection } from "@/components/hero-section";
import { ProjectsPreview } from "@/components/projects-preview";

export default function HomePage() {
  return (
    <main id="main" className="relative z-10">
      <HeroSection />
      <ProjectsPreview />
    </main>
  );
}