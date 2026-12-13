import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { TechnicalFocus } from "@/components/sections/TechnicalFocus";
import { Research } from "@/components/sections/Research";
import { Timeline } from "@/components/sections/Timeline";
import { Skills } from "@/components/sections/Skills";
import { ProjectResults } from "@/components/sections/ProjectResults";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: profile.positioning,
  description:
    `${profile.positioning} at ${profile.education.institution}, expected ${profile.education.expectedGraduation}. Open to internships and suitable full-time roles, remote or relocation within India.`,
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TechnicalFocus />
      <FeaturedProjects />
      <Research />
      <Timeline />
      <Skills />
      <ProjectResults />
      <Contact />
    </div>
  );
}
