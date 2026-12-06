import React from "react";
import { CheckCircle2, Code2, Cpu, GraduationCap, Trophy } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import resumeData from "@/data/resume.json";

export function AboutSection() {
  const { personal, skills } = resumeData;
  const softSkills = skills.find((s) => s.category === "Soft Skills")?.items || [];

  return (
    <AnimatedSection
      id="about"
      badge="About Me"
      title="Background & Engineering Focus"
      subtitle="Combining analytical data science principles with modern full stack software craftsmanship."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Bio paragraphs */}
        <div className="lg:col-span-7 space-y-5 text-foreground/90 leading-relaxed text-base sm:text-lg">
          {personal.bio.map((paragraph, index) => (
            <p key={index} className="text-foreground/85 font-light">
              {paragraph}
            </p>
          ))}

          {/* Core Soft Competencies */}
          <div className="pt-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted mb-3">
              Leadership & Core Competencies
            </h4>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-foreground/85 hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights / Fast Facts Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {personal.highlights.map((item, idx) => {
            const icons = [GraduationCap, Cpu, Trophy, Code2];
            const Icon = icons[idx % icons.length];
            return (
              <Card key={item.label} className="p-5 flex items-start gap-4 hover:border-surface-border-hover transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted">
                    {item.label}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-foreground mt-0.5">
                    {item.value}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
