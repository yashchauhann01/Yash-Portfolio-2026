"use client";

import React, { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ProjectCard, ProjectItem } from "@/components/sections/ProjectCard";
import { ProjectDetailsModal } from "@/components/sections/ProjectDetailsModal";
import resumeData from "@/data/resume.json";

export function ProjectsSection() {
  const { projects, contact } = resumeData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <AnimatedSection
      id="projects"
      badge="Work & Architecture"
      title="Featured Projects"
      subtitle="Selected full stack applications, distributed platforms, and machine learning microservices."
    >
      {/* Responsive Grid: 1 col on mobile, 2 col on tablet, 3 col on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <ProjectCard
            key={proj.id}
            project={proj}
            email={contact.email}
            onViewDetails={(item) => setSelectedProject(item)}
          />
        ))}
      </div>

      {/* Accessible Detail Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        contactEmail={contact.email}
      />
    </AnimatedSection>
  );
}
