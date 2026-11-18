"use client";

import React, { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, FolderGit2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";

interface ProjectItem {
  id: string;
  title: string;
  tagline?: string;
  duration: string;
  description: string;
  technologies: string[];
  productionGrade?: boolean;
}

interface ProjectCardProps {
  project: ProjectItem;
  email: string;
}

export function ProjectCard({ project, email }: ProjectCardProps) {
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

    // Subtle max rotation: +/- 6 degrees
    const rY = ((x - centerX) / centerX) * 6;
    const rX = -((y - centerY) / centerY) * 6;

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
      className="group relative rounded-2xl bg-surface border border-surface-border p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm hover:border-zinc-700/80 hover:shadow-card transition-colors"
    >
      {/* Dynamic Radial Spotlight Glow follow cursor */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgba(16, 185, 129, 0.08), transparent 70%)`,
        }}
      />

      {/* Top Content */}
      <div className="relative z-10">
        <CardHeader className="mb-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent transition-transform duration-300 group-hover:scale-105">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono bg-surface-subtle border border-surface-border text-zinc-400">
              <Clock className="w-3 h-3 text-accent" />
              <span>{project.duration}</span>
            </div>
          </div>

          <CardTitle className="text-xl font-bold text-zinc-100 group-hover:text-accent transition-colors">
            {project.title}
          </CardTitle>

          {project.tagline && (
            <p className="text-xs font-mono text-accent/90 mt-1">
              {project.tagline}
            </p>
          )}
        </CardHeader>

        <CardContent className="space-y-4 p-0">
          <p className="text-sm text-zinc-400 leading-relaxed font-light">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="pt-2">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-subtle border border-surface-border text-zinc-300 group-hover:border-zinc-700/70 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </div>

      {/* Footer */}
      <div className="relative z-10">
        <CardFooter className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between">
          <div>
            {project.productionGrade && (
              <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                Production Grade
              </span>
            )}
          </div>
          <Button
            href={`mailto:${email}?subject=Inquiry regarding ${encodeURIComponent(project.title)}`}
            variant="outline"
            size="sm"
            icon={<ExternalLink className="w-3.5 h-3.5" />}
            iconPosition="right"
          >
            Discuss Project
          </Button>
        </CardFooter>
      </div>
    </motion.div>
  );
}
