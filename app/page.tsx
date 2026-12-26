import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProjectCarousel } from "@/components/project-carousel";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <section id="projects" className="container py-16 sm:py-24">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Some projects I&apos;ve built to learn new technologies and solve real world problems
          </p>
        </div>
        <ProjectCarousel />
      </section>
      <AboutSection />
    </div>
  );
}
