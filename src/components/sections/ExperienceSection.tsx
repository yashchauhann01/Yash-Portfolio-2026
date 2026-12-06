import React from "react";
import { Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import resumeData from "@/data/resume.json";

export function ExperienceSection() {
  const { experience } = resumeData;

  return (
    <AnimatedSection
      id="experience"
      badge="Career Path"
      title="Professional Experience"
      subtitle="Industry engineering internships, production codebase contributions, and scalable delivery."
    >
      <div className="relative border-l border-surface-border ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-8 sm:space-y-10">
        {experience.map((exp) => (
          <div key={exp.id} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-accent group-hover:scale-125 transition-transform" />

            <Card className="p-6 sm:p-8 hover:border-surface-border-hover transition-colors" glow>
              <CardHeader className="mb-4">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/20">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <CardTitle className="text-xl sm:text-2xl font-bold text-foreground">
                    {exp.role}
                  </CardTitle>
                  <p className="text-base font-semibold text-accent">
                    {exp.company}
                  </p>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-0">
                <ul className="space-y-2.5">
                  {exp.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/85 font-light leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                {exp.technologies && (
                  <div className="pt-4 border-t border-surface-border flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-subtle border border-surface-border text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
