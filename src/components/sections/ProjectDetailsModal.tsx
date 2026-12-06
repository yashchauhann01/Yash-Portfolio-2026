"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Clock, Layers, Sparkles, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProjectPreviewGraphic } from "@/components/sections/ProjectPreviewGraphic";

export interface ProjectModalData {
  id: string;
  title: string;
  tagline?: string;
  duration: string;
  description: string;
  technologies: string[];
}

interface ProjectDetailsModalProps {
  project: ProjectModalData | null;
  onClose: () => void;
  contactEmail: string;
}

export function ProjectDetailsModal({
  project,
  onClose,
  contactEmail,
}: ProjectDetailsModalProps) {
  const shouldReduceMotion = useReducedMotion();

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop with glass blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.95, y: 20 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 15 }
            }
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 300,
              duration: shouldReduceMotion ? 0 : 0.3,
            }}
            className="relative w-full max-w-2xl bg-surface/95 border border-surface-border shadow-2xl rounded-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border/80 bg-surface-subtle/50">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-muted">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Project Specifications</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-surface-border/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
              {/* Project Preview Graphic */}
              <ProjectPreviewGraphic projectId={project.id} title={project.title} />

              {/* Title & Duration */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3
                    id="project-modal-title"
                    className="text-2xl font-bold text-foreground"
                  >
                    {project.title}
                  </h3>
                  {project.duration && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-surface-subtle border border-surface-border text-foreground/85">
                      <Clock className="w-3.5 h-3.5 text-accent" />
                      <span>{project.duration}</span>
                    </div>
                  )}
                </div>

                {project.tagline && (
                  <p className="text-sm font-mono text-accent">
                    {project.tagline}
                  </p>
                )}
              </div>

              {/* Full Description from resume */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted">
                  Architecture &amp; Overview
                </h4>
                <p className="text-sm sm:text-base text-foreground/85 font-light leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Technology Stack Grid */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-accent" />
                  Verified Technology Stack ({project.technologies.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-surface-subtle border border-surface-border text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="p-5 sm:p-6 bg-surface-subtle/40 border-t border-surface-border flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-muted">
                Verified with Yash Chauhan&apos;s Engineering Resume
              </span>

              <div className="flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onClose}
                >
                  Close
                </Button>
                <Button
                  href={`mailto:${contactEmail}?subject=Inquiry regarding ${encodeURIComponent(project.title)}`}
                  variant="primary"
                  size="sm"
                  icon={<Mail className="w-3.5 h-3.5" />}
                >
                  Discuss Project
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
