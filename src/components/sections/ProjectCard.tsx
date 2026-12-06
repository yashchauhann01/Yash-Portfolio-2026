"use client";

import React, { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, Info, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProjectPreviewGraphic } from "@/components/sections/ProjectPreviewGraphic";

export interface ProjectItem {
  id: string;
  title: string;
  tagline?: string;
  duration: string;
  description: string;
  technologies: string[];
}

interface ProjectCardProps {
  project: ProjectItem;
  email: string;
  onViewDetails: (project: ProjectItem) => void;
}

export function ProjectCard({ project, email, onViewDetails }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle max rotation: +/- 5 degrees
    const rY = ((x - centerX) / centerX) * 5;
    const rX = -((y - centerY) / centerY) * 5;

    setRotateX(rX);
    setRotateY(rY);
    setGlowPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  // Show top 5 tech chips on the card face, with a +N badge for the rest
  const visibleTech = project.technologies.slice(0, 5);
  const remainingCount = project.technologies.length - visibleTech.length;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      animate={
        shouldReduceMotion
          ? {}
          : {
              rotateX,
              rotateY,
            }
      }
      whileHover={
        shouldReduceMotion
          ? {}
          : {
              y: -6,
              transition: { duration: 0.25, ease: "easeOut" },
            }
      }
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative rounded-2xl bg-surface/90 backdrop-blur-sm border border-surface-border p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-sm hover:border-accent/40 hover:shadow-card transition-colors duration-300"
    >
      {/* Dynamic Cursor-Tracking Primary Accent Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgb(var(--color-accent) / 0.12), transparent 70%)`,
        }}
      />

      {/* Top Half: Project Preview Graphic + Metadata */}
      <div className="relative z-10 space-y-4">
        {/* Project Specific Architectural Visual Preview */}
        <ProjectPreviewGraphic projectId={project.id} title={project.title} />

        {/* Title, Tagline & Duration */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors leading-snug">
              {project.title}
            </h3>
            {project.duration && (
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono bg-surface-subtle border border-surface-border text-muted shrink-0 mt-0.5">
                <Clock className="w-3 h-3 text-accent" />
                <span>{project.duration}</span>
              </div>
            )}
          </div>

          {project.tagline && (
            <p className="text-xs font-mono text-accent/90 line-clamp-1">
              {project.tagline}
            </p>
          )}
        </div>

        {/* Description snippet */}
        <p className="text-xs sm:text-sm text-muted leading-relaxed font-light line-clamp-3">
          {project.description}
        </p>

        {/* Verified Tech Chips */}
        <div className="pt-1">
          <div className="flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-subtle border border-surface-border text-foreground/85 group-hover:border-surface-border-hover transition-colors"
              >
                {tech}
              </span>
            ))}
            {remainingCount > 0 && (
              <button
                type="button"
                onClick={() => onViewDetails(project)}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-accent/10 border border-accent/20 text-accent hover:bg-accent/20 transition-colors cursor-pointer"
              >
                +{remainingCount} more
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Controls: View Details Modal Trigger + Discuss Project Link */}
      <div className="relative z-10 mt-6 pt-4 border-t border-surface-border flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => onViewDetails(project)}
          icon={<Info className="w-3.5 h-3.5 text-accent" />}
          className="focus-visible:ring-accent"
        >
          View Details
        </Button>

        <Button
          href={`mailto:${email}?subject=Inquiry regarding ${encodeURIComponent(project.title)}`}
          variant="outline"
          size="sm"
          icon={<ExternalLink className="w-3.5 h-3.5" />}
          iconPosition="right"
        >
          Discuss
        </Button>
      </div>
    </motion.div>
  );
}
