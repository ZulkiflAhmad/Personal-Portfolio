import { SplineSceneBasic } from "@/components/ui/spline-scene-demo";
import { StatementSection } from "@/components/sections/statement-section";
import { AboutSection } from "@/components/sections/about-section";
import { TechDock } from "@/components/sections/tech-dock";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* 1 — Hero (entry animations inside component) */}
      <section className="p-3 md:p-8">
        <SplineSceneBasic />
      </section>

      {/* 2 — Statement (word-by-word blur reveal on scroll) */}
      <StatementSection />

      {/* 3 — About (interest cards with scroll reveal) */}
      <AboutSection />

      {/* 4 — Tech Stack (fade up on scroll) */}
      <TechDock />

      {/* 5 — Projects (header slides left, cards fade up) */}
      <ProjectsSection />

      {/* 6 — Testimonials (fade up on scroll) */}
      <TestimonialsSection />

      {/* 7 — Contact + Footer */}
      <ContactSection />
    </main>
  );
}
