import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProjectCarousel } from "@/components/project-carousel";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <section id="projects" className="container pb-12 pt-10">
        <div className="mb-6">
          <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] leading-tight text-heading">Featured Projects</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Some projects I&apos;ve built to learn new technologies and solve real world problems
          </p>
        </div>
        <ProjectCarousel />
      </section>
      <AboutSection />
    </div>
  );
}
