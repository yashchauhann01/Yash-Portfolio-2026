"use client";

import React from "react";
import {
  Code,
  Layers,
  Server,
  Database,
  Cloud,
  GitBranch,
  Binary,
  CheckCircle,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import resumeData from "@/data/resume.json";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "Programming Languages": Code,
  "Frontend Development": Layers,
  "Backend Development": Server,
  "Database Management": Database,
  "Cloud Computing": Cloud,
  "Version Control & Tools": GitBranch,
  "Core CS & Algorithms": Binary,
  "Soft Skills": CheckCircle,
};

export function SkillsSection() {
  const { skills } = resumeData;
  const shouldReduceMotion = useReducedMotion();

  const chipContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const chipItem: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, scale: shouldReduceMotion ? 1 : 0.88 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <AnimatedSection
      id="skills"
      badge="Technical Stack"
      title="Skills & Technologies"
      subtitle="A breakdown of programming languages, frameworks, cloud services, and architectures I work with."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((group) => {
          const Icon = categoryIconMap[group.category] || Code;

          return (
            <Card
              key={group.category}
              className="p-5 sm:p-6 flex flex-col justify-between"
              glow
            >
              <div>
                <CardHeader className="mb-4">
                  <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    {group.category}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0">
                  <motion.div
                    className="flex flex-wrap gap-1.5"
                    variants={chipContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                  >
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill}
                        variants={chipItem}
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : {
                                y: -2,
                                scale: 1.05,
                                transition: { duration: 0.15 },
                              }
                        }
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-subtle border border-surface-border text-foreground/85 hover:border-accent/40 hover:text-accent hover:bg-accent/5 transition-colors select-none cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
