"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import resumeData from "@/data/resume.json";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", "about", "skills", "projects", "experience", "education", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px" }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-surface/95 backdrop-blur-md border-b border-surface-border shadow-lg shadow-black/20"
          : "bg-surface/80 backdrop-blur-sm border-b border-surface-border/40"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="#hero"
          className="flex items-center gap-2 group font-mono text-sm tracking-tight text-foreground focus:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-accent group-hover:scale-125 transition-transform" />
          <span className="font-semibold tracking-tight group-hover:text-accent transition-colors">
            {resumeData.personal.name}
          </span>
          <span className="text-muted/50">/</span>
          <span className="text-xs text-muted hidden sm:inline font-mono">
            portfolio
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-background/60 border border-surface-border rounded-full px-4 py-1.5 backdrop-blur-sm">
          {navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-accent/15 text-accent font-semibold"
                    : "text-muted hover:text-foreground hover:bg-surface-hover/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Socials */}
        <div className="hidden sm:flex items-center gap-2">
          {resumeData.contact.github && (
            <Button
              href={resumeData.contact.github}
              variant="ghost"
              size="sm"
              icon={<GithubIcon className="w-4 h-4" />}
              aria-label="GitHub profile"
            />
          )}
          {resumeData.contact.linkedin && (
            <Button
              href={resumeData.contact.linkedin}
              variant="ghost"
              size="sm"
              icon={<LinkedinIcon className="w-4 h-4" />}
              aria-label="LinkedIn profile"
            />
          )}
          <Button
            href={`mailto:${resumeData.contact.email}`}
            variant="primary"
            size="sm"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            iconPosition="right"
          >
            Say Hello
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-surface-subtle border border-surface-border text-foreground/85 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-surface-border bg-surface/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                    isActive
                      ? "bg-accent/15 text-accent font-semibold"
                      : "text-foreground/85 hover:bg-surface-hover"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-surface-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              {resumeData.contact.github && (
                <Button
                  href={resumeData.contact.github}
                  variant="secondary"
                  size="sm"
                  icon={<GithubIcon className="w-4 h-4" />}
                >
                  GitHub
                </Button>
              )}
              {resumeData.contact.linkedin && (
                <Button
                  href={resumeData.contact.linkedin}
                  variant="secondary"
                  size="sm"
                  icon={<LinkedinIcon className="w-4 h-4" />}
                >
                  LinkedIn
                </Button>
              )}
            </div>

            <Button
              href={`mailto:${resumeData.contact.email}`}
              variant="primary"
              size="sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

