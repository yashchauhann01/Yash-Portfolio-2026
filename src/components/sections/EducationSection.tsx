import React from "react";
import { GraduationCap, Award, Calendar, MapPin, Trophy } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import resumeData from "@/data/resume.json";

export function EducationSection() {
  const { education, achievements } = resumeData;

  return (
    <AnimatedSection
      id="education"
      badge="Academics & Honors"
      title="Education & Achievements"
      subtitle="Academic background in computer science & data science, accompanied by competitive hackathons and credentials."
    >
      <div className="space-y-10 sm:space-y-12">
        {/* Education Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((item) => (
            <Card
              key={item.id}
              className="p-6 flex flex-col justify-between hover:border-surface-border-hover transition-colors"
              glow
            >
              <div>
                <CardHeader className="mb-4">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono bg-surface-subtle border border-surface-border text-muted">
                      <Calendar className="w-3 h-3 text-accent" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <CardTitle className="text-lg font-bold text-foreground">
                    {item.degree}
                  </CardTitle>

                  <p className="text-sm font-semibold text-accent mt-0.5">
                    {item.institution}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted mt-1">
                    <MapPin className="w-3 h-3 text-accent" />
                    <span>{item.location}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 p-0">
                  {item.score && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-accent/10 text-accent border border-accent/20">
                      <span>Score: {item.score}</span>
                    </div>
                  )}

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 pt-2">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-muted leading-relaxed font-light">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Hackathons & Certifications Grid */}
        <div>
          <div className="mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-accent" />
            <h3 className="text-xl font-bold text-foreground">
              Certifications & Hackathon Honors
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="p-4 rounded-xl bg-surface border border-surface-border hover:border-surface-border-hover hover:-translate-y-0.5 transition-all flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-surface-subtle text-accent border border-surface-border">
                      {ach.type}
                    </span>
                    <span className="text-xs font-mono text-muted">
                      {ach.date}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-muted font-light">
                    {ach.organization}
                    {ach.role ? ` • ${ach.role}` : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
