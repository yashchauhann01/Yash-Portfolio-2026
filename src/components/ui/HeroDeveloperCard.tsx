"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Terminal, Cpu, Database, Server, Code2 } from "lucide-react";

export function HeroDeveloperCard() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
      className="relative w-full max-w-lg mx-auto lg:max-w-none"
    >
      {/* Ambient background glow behind the card */}
      <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 via-emerald-500/10 to-teal-500/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 -z-10" />

      {/* Main Terminal Window */}
      <div className="rounded-2xl bg-surface/90 backdrop-blur-md border border-surface-border shadow-2xl overflow-hidden font-mono text-xs">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-surface-subtle/80 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/40" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/40" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/40" />
            <span className="ml-2 text-zinc-400 text-[11px] font-mono flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <span>engineer.config.ts</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span className="text-accent font-medium">LIVE</span>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-5 sm:p-6 space-y-3 text-zinc-300 leading-relaxed overflow-x-auto">
          {/* Import statement */}
          <div className="text-zinc-500">
            <span className="text-purple-400">import</span> &#123;{" "}
            <span className="text-emerald-400">Engineer</span>,{" "}
            <span className="text-emerald-400">DataScience</span> &#125;{" "}
            <span className="text-purple-400">from</span>{" "}
            <span className="text-amber-300">&quot;@yash/core&quot;</span>;
          </div>

          <div className="pt-1">
            <span className="text-purple-400">export const</span>{" "}
            <span className="text-blue-400 font-semibold">yash</span>:{" "}
            <span className="text-emerald-400">Engineer</span> = &#123;
          </div>

          <div className="pl-4 sm:pl-6 space-y-1.5 border-l border-surface-border/50 ml-1">
            <div>
              <span className="text-zinc-400">education:</span> &#123;
              <div className="pl-4 text-zinc-400">
                degree: <span className="text-amber-300">&quot;B.Tech CSE (Data Science)&quot;</span>,
                <br />
                college: <span className="text-amber-300">&quot;ABES Engineering College&quot;</span>,
                <br />
                batch: <span className="text-blue-400">2023</span> - <span className="text-blue-400">2027</span>
              </div>
              &#125;,
            </div>

            <div>
              <span className="text-zinc-400">coreStack:</span> [
              <span className="text-amber-300">&quot;Spring Boot&quot;</span>,{" "}
              <span className="text-amber-300">&quot;React.js&quot;</span>,{" "}
              <span className="text-amber-300">&quot;Node.js&quot;</span>,{" "}
              <span className="text-amber-300">&quot;Docker&quot;</span>],
            </div>

            <div>
              <span className="text-zinc-400">databases:</span> [
              <span className="text-amber-300">&quot;PostgreSQL&quot;</span>,{" "}
              <span className="text-amber-300">&quot;MongoDB&quot;</span>,{" "}
              <span className="text-amber-300">&quot;MySQL&quot;</span>],
            </div>

            <div>
              <span className="text-zinc-400">currentStatus:</span>{" "}
              <span className="text-accent">&quot;Open to Opportunities&quot;</span>,
            </div>

            <div>
              <span className="text-zinc-400">focus:</span>{" "}
              <span className="text-amber-300">&quot;High-throughput APIs &amp; ML Services&quot;</span>
            </div>
          </div>

          <div>&#125;;</div>
        </div>

        {/* Mini Status Footer / Architecture Badges */}
        <div className="px-5 py-3.5 bg-surface-subtle/50 border-t border-surface-border/80 flex flex-wrap items-center justify-between gap-3 text-[11px]">
          <div className="flex items-center gap-3 text-zinc-400">
            <span className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Server className="w-3.5 h-3.5 text-accent" />
              RESTful APIs
            </span>
            <span className="text-zinc-700">•</span>
            <span className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Database className="w-3.5 h-3.5 text-accent" />
              Scalable DBs
            </span>
          </div>

          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-accent/10 text-accent border border-accent/20">
            <Sparkles className="w-3 h-3 text-accent" />
            <span>Full Stack Ready</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
