"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeChefIcon,
  HackerRankIcon,
} from "@/components/ui/Icons";
import resumeData from "@/data/resume.json";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { personal, contact } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-surface-border bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 font-mono text-sm font-semibold text-zinc-100">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>{personal.name}</span>
            </div>
            <p className="text-xs text-zinc-400 font-light">
              &copy; {currentYear} {personal.name}. Built with Next.js &amp; Tailwind CSS.
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-surface transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-surface transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
            {contact.leetcode && (
              <a
                href={contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-zinc-400 hover:text-amber-500 hover:bg-surface transition-colors"
                aria-label="LeetCode Profile"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>
            )}
            {contact.codechef && (
              <a
                href={contact.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-zinc-400 hover:text-amber-600 hover:bg-surface transition-colors"
                aria-label="CodeChef Profile"
              >
                <CodeChefIcon className="w-4 h-4" />
              </a>
            )}
            {contact.hackerrank && (
              <a
                href={contact.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-zinc-400 hover:text-emerald-400 hover:bg-surface transition-colors"
                aria-label="HackerRank Profile"
              >
                <HackerRankIcon className="w-4 h-4" />
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-surface border border-surface-border text-zinc-400 hover:text-accent hover:border-accent/40 transition-colors ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
