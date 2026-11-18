"use client";

import React from "react";
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeChefIcon,
  HackerRankIcon,
} from "@/components/ui/Icons";
import resumeData from "@/data/resume.json";

export function HeroSection() {
  const { personal, contact } = resumeData;
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative pt-8 pb-12 sm:pt-14 sm:pb-16 overflow-hidden border-b border-surface-border/60"
    >
      {/* Subtle Background Glow with subtle pulse */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.15, 1],
                opacity: [0.4, 0.7, 0.4],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="max-w-3xl space-y-6"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-accent/10 text-accent border border-accent/20">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>Available for Full-Time &amp; Internship Opportunities</span>
            </div>
          </motion.div>

          {/* Heading with staggered text reveal */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-100 leading-tight">
              {personal.name}
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-zinc-300">
              {personal.headline}
            </h2>
          </motion.div>

          {/* Subheadline & Location */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed max-w-2xl"
          >
            {personal.subheadline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 text-xs font-mono text-zinc-400"
          >
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span>{personal.location}</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="pt-2 flex flex-wrap items-center gap-3.5"
          >
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              icon={<ArrowUpRight className="w-4 h-4" />}
              iconPosition="right"
            >
              View Projects
            </Button>
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              icon={<Mail className="w-4 h-4" />}
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Social Profiles Quick Row */}
          <motion.div
            variants={itemVariants}
            className="pt-6 border-t border-surface-border/70 flex flex-wrap items-center gap-3"
          >
            <span className="text-xs font-mono text-zinc-400">Profiles:</span>
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-zinc-300 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all"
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
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-zinc-300 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all"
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
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-zinc-300 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all"
              >
                <LeetCodeIcon className="w-3.5 h-3.5 text-amber-500" />
                <span>LeetCode</span>
              </a>
            )}
            {contact.codechef && (
              <a
                href={contact.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-zinc-300 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all"
              >
                <CodeChefIcon className="w-3.5 h-3.5 text-amber-600" />
                <span>CodeChef</span>
              </a>
            )}
            {contact.hackerrank && (
              <a
                href={contact.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-surface-border text-zinc-300 hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all"
              >
                <HackerRankIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>HackerRank</span>
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
