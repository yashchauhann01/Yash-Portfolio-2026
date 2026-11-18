import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  containerClassName?: string;
}

export function Section({
  id,
  badge,
  title,
  subtitle,
  children,
  className,
  containerClassName,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-12 sm:py-16 relative scroll-mt-20", className)}
      {...props}
    >
      <div
        className={cn(
          "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative",
          containerClassName
        )}
      >
        {(badge || title || subtitle) && (
          <div className="mb-8 sm:mb-10 max-w-2xl">
            {badge && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide bg-accent/10 text-accent border border-accent/20 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                {badge}
              </div>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-100">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2 text-base sm:text-lg text-zinc-400 leading-relaxed font-light">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
