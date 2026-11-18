import React from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import resumeData from "@/data/resume.json";

export function ProjectsSection() {
  const { projects, contact } = resumeData;

  return (
    <AnimatedSection
      id="projects"
      badge="Work & Architecture"
      title="Featured Projects"
      subtitle="Selected full stack applications, distributed platforms, and machine learning microservices."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <ProjectCard key={proj.id} project={proj} email={contact.email} />
        ))}
      </div>
    </AnimatedSection>
  );
}
