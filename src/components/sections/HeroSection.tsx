"use client";

import React from "react";
import { ArrowUpRight, MapPin, Mail, Download } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeChefIcon,
  HackerRankIcon,
} from "@/components/ui/Icons";
import { TypewriterRoles } from "@/components/ui/TypewriterRoles";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { HeroDeveloperCard } from "@/components/ui/HeroDeveloperCard";
import resumeData from "@/data/resume.json";

const dynamicRoles = [
  "Full Stack Developer",
  "Java Backend Developer",
  "Software Engineer",
  "AI Enthusiast",
];

export function HeroSection() {
  const { personal, contact } = resumeData;
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative pt-10 pb-16 sm:pt-16 sm:pb-20 overflow-hidden border-b border-surface-border/60"
    >
      {/* 1. Animated Canvas / Grid / Particle Background */}
      <HeroBackground />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Introduction & CTA */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Status Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-availability/10 text-availability border border-availability/20 shadow-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-availability animate-pulse" />
                <span>Available for Full-Time &amp; Internship Opportunities</span>
              </div>
            </motion.div>

            {/* Prominent Name & Dynamic Cycling Roles */}
            <motion.div variants={itemVariants} className="space-y-2 sm:space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                {personal.name}
              </h1>

              {/* Dynamic Cycling Role Heading */}
              <div className="text-xl sm:text-2xl lg:text-3xl font-semibold text-foreground/90 flex flex-wrap items-center gap-x-2.5 min-h-[2.25rem]">
                <span className="text-muted font-normal">I&apos;m a</span>
                <span
                  className="font-semibold"
                  style={{ filter: "drop-shadow(0 0 12px rgb(var(--color-accent) / 0.35))" }}
                >
                  <TypewriterRoles
                    roles={dynamicRoles}
                    textClassName="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent"
                  />
                </span>
              </div>
            </motion.div>

            {/* Subheadline & Location */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-muted font-light leading-relaxed max-w-xl"
            >
              {personal.subheadline}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 text-xs font-mono text-muted"
            >
              <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>{personal.location}</span>
            </motion.div>

            {/* Interactive CTAs with smooth animations */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center gap-3 sm:gap-3.5"
            >
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                className="group bg-gradient-to-r from-accent to-secondary text-background hover:brightness-110 shadow-accent-sm hover:shadow-accent-md transition-all duration-300"
                icon={
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                }
                iconPosition="right"
              >
                View Projects
              </Button>

              {/* Download Resume Button styled identically to Contact Me */}
              <a
                href="/resume.pdf"
                download="Yash_Chauhan_Resume.pdf"
                aria-label="Download Yash Chauhan's Resume as PDF"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-base font-medium bg-surface text-foreground border border-surface-border hover:bg-surface-hover hover:border-surface-border-hover active:translate-y-[1px] transition-all duration-300 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 cursor-pointer"
              >
                <Download className="w-4 h-4 text-accent transition-transform duration-300 group-hover:scale-110 shrink-0" />
                <span>Resume</span>
              </a>

              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                className="group transition-all duration-300"
                icon={
                  <Mail className="w-4 h-4 transition-transform duration-300 group-hover:scale-110 text-accent" />
                }
              >
                Contact Me
              </Button>
            </motion.div>

            {/* Social Profiles Quick Row */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-surface-border/70 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <span className="text-xs font-mono text-muted">Profiles:</span>
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
              {contact.leetcode && (
                <a
                  href={contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5 text-warning" />
                  <span>LeetCode</span>
                </a>
              )}
              {contact.codechef && (
                <a
                  href={contact.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <CodeChefIcon className="w-3.5 h-3.5 text-warning/80" />
                  <span>CodeChef</span>
                </a>
              )}
              {contact.hackerrank && (
                <a
                  href={contact.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <HackerRankIcon className="w-3.5 h-3.5 text-accent" />
                  <span>HackerRank</span>
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Code-Inspired Graphic / Terminal Illustration */}
          <div className="lg:col-span-5 hidden sm:block">
            <HeroDeveloperCard />
          </div>
        </div>
      </div>
    </section>
  );
}
